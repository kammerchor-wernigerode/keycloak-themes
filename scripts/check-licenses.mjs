import { readFileSync } from "node:fs";
import { text } from "node:stream/consumers";
import { pathToFileURL } from "node:url";

export function findLicenseViolations(sbom, policy) {
    return (sbom.components ?? [])
        .filter(component => !policy.exceptions.some(e => e.package === component.name))
        .map(component => ({ component, licenses: licenseIdsOf(component) }))
        .filter(({ licenses }) => !licenses.some(id => isAllowed(id, policy.allowed)))
        .map(
            ({ component, licenses }) =>
                `${component.name}@${component.version}: ${licenses.join(", ") || "no license declared"}`
        );
}

function licenseIdsOf(component) {
    return (component.licenses ?? []).map(
        entry => entry.expression ?? entry.license?.id ?? entry.license?.name
    );
}

function isAllowed(idOrExpression, allowed) {
    const isAllowedId = id => allowed.includes(id);
    const ids = idOrExpression.replace(/[()]/g, "").split(/\s+(?:OR|AND)\s+/);
    const isChoiceOnly = !/\sAND\s/.test(idOrExpression);
    return isChoiceOnly ? ids.some(isAllowedId) : ids.every(isAllowedId);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
    const policy = JSON.parse(
        readFileSync(new URL("../license-policy.json", import.meta.url))
    );
    const violations = findLicenseViolations(
        JSON.parse(await text(process.stdin)),
        policy
    );
    violations.forEach(violation => console.error(violation));
    process.exitCode = violations.length ? 1 : 0;
}
