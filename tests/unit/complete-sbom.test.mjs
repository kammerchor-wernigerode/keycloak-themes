import { test } from "node:test";
import assert from "node:assert/strict";
import { completeSbom, findUnlistedMavenPurls } from "../../scripts/complete-sbom.mjs";

const component = (name, version) => ({
    "bom-ref": `${name}@${version}`,
    name,
    version,
    purl: `pkg:npm/${name}@${version}`
});
const npmSbom = {
    metadata: { component: { "bom-ref": "theme@1.0.0" } },
    components: [component("keycloakify", "11.0.0")],
    dependencies: [
        { ref: "theme@1.0.0", dependsOn: ["keycloakify@11.0.0"] },
        { ref: "keycloakify@11.0.0", dependsOn: [] }
    ]
};
const lockfile = {
    packages: { "node_modules/vite": { version: "8.0.0", license: "MIT", dev: true } }
};
const accountPurl = "pkg:maven/io.example/account@0.7";
const manifest = {
    keycloakify: "11.0.0",
    buildTools: ["vite"],
    components: [{ name: "account", version: "0.7", purl: accountPurl }]
};

test("lists runtime packages, embedding build tools and bundled components", () => {
    const sbom = completeSbom(npmSbom, manifest, lockfile);
    assert.deepEqual(
        sbom.components.map(({ name }) => name),
        ["keycloakify", "vite", "account"]
    );
    assert.deepEqual(sbom.dependencies, [
        { ref: "theme@1.0.0", dependsOn: ["keycloakify@11.0.0", "pkg:npm/vite@8.0.0"] },
        { ref: "keycloakify@11.0.0", dependsOn: [accountPurl] },
        { ref: "pkg:npm/vite@8.0.0", dependsOn: [] },
        { ref: accountPurl, dependsOn: [] }
    ]);
});

test("rejects a Keycloakify version the manifest does not describe", () => {
    assert.throws(
        () => completeSbom(npmSbom, { ...manifest, keycloakify: "10.0.0" }, lockfile),
        /describes keycloakify 10\.0\.0, but 11\.0\.0 is installed/
    );
});

test("rejects a build tool that is not locked", () => {
    assert.throws(
        () => completeSbom(npmSbom, { ...manifest, buildTools: ["webpack"] }, lockfile),
        /Build tool webpack is missing in package-lock\.json/
    );
});

test("finds Maven artifacts in the JAR that the SBOM does not list", () => {
    const sbom = completeSbom(npmSbom, manifest, lockfile);
    const pomProperties = [
        "artifactId=account\ngroupId=io.example\nversion=0.7\n",
        "artifactId=theme\ngroupId=own\nversion=1.0.0\n",
        "version=1.1.5\r\ngroupId=dev.example\r\nartifactId=extension\r\n"
    ].join("");
    assert.deepEqual(findUnlistedMavenPurls(sbom, pomProperties, "theme"), [
        "pkg:maven/dev.example/extension@1.1.5"
    ]);
});
