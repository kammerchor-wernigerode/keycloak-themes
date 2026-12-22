import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { text } from "node:stream/consumers";
import { pathToFileURL } from "node:url";

export function completeSbom(sbom, { keycloakify, buildTools, components }, lockfile) {
    const keycloakifyComponent = sbom.components.find(
        ({ name }) => name === "keycloakify"
    );
    if (keycloakifyComponent?.version !== keycloakify) {
        throw new Error(
            `bundled-components.json describes keycloakify ${keycloakify}, but ${keycloakifyComponent?.version} is installed. See "Update dependencies" in README.md.`
        );
    }
    const tools = buildTools.map(name => toComponent(describeBuildTool(name, lockfile)));
    const bundled = components.map(toComponent);
    return {
        ...sbom,
        components: [...sbom.components, ...tools, ...bundled],
        dependencies: [
            ...sbom.dependencies.map(({ ref, dependsOn }) => ({
                ref,
                dependsOn: [
                    ...dependsOn,
                    ...(ref === sbom.metadata.component["bom-ref"] ? refsOf(tools) : []),
                    ...(ref === keycloakifyComponent["bom-ref"] ? refsOf(bundled) : [])
                ]
            })),
            ...refsOf([...tools, ...bundled]).map(ref => ({ ref, dependsOn: [] }))
        ]
    };
}

function describeBuildTool(name, lockfile) {
    const locked = lockfile.packages[`node_modules/${name}`];
    if (!locked) {
        throw new Error(`Build tool ${name} is missing in package-lock.json`);
    }
    return {
        name,
        version: locked.version,
        purl: `pkg:npm/${name.replace("@", "%40")}@${locked.version}`,
        licenses: locked.license ? [{ expression: locked.license }] : []
    };
}

function toComponent(description) {
    return { "bom-ref": description.purl, type: "library", ...description };
}

function refsOf(components) {
    return components.map(component => component["bom-ref"]);
}

export function findUnlistedMavenPurls(sbom, pomProperties, ownArtifactId) {
    const valuesOf = key =>
        [...pomProperties.matchAll(new RegExp(`^${key}=(.*?)\\r?$`, "gm"))].map(
            ([, value]) => value
        );
    const artifactIds = valuesOf("artifactId");
    const groupIds = valuesOf("groupId");
    const versions = valuesOf("version");
    const listed = new Set(sbom.components.map(({ purl }) => purl));
    return artifactIds
        .map((artifactId, i) => ({
            artifactId,
            purl: `pkg:maven/${groupIds[i]}/${artifactId}@${versions[i]}`
        }))
        .filter(
            ({ artifactId, purl }) => artifactId !== ownArtifactId && !listed.has(purl)
        )
        .map(({ purl }) => purl);
}

function readJson(relativePath) {
    return JSON.parse(readFileSync(new URL(relativePath, import.meta.url)));
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
    const sbom = completeSbom(
        JSON.parse(await text(process.stdin)),
        readJson("../bundled-components.json"),
        readJson("../package-lock.json")
    );
    const jarPath = process.argv[2];
    if (jarPath) {
        const unlisted = findUnlistedMavenPurls(
            sbom,
            execFileSync("unzip", ["-p", jarPath, "META-INF/maven/*/pom.properties"], {
                encoding: "utf8"
            }),
            readJson("../package.json").name
        );
        if (unlisted.length) {
            throw new Error(`Missing in bundled-components.json: ${unlisted.join(", ")}`);
        }
    }
    console.log(JSON.stringify(sbom, null, 2));
}
