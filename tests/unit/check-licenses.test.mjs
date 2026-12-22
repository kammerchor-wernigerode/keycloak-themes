import { test } from "node:test";
import assert from "node:assert/strict";
import { findLicenseViolations } from "../../scripts/check-licenses.mjs";

const policy = { allowed: ["MIT", "Apache-2.0"], exceptions: [{ package: "excused" }] };
const component = (name, licenses) => ({ name, version: "1.0.0", licenses });

test("accepts allowed ids and expressions with one allowed alternative", () => {
    const sbom = {
        components: [
            component("a", [{ license: { id: "MIT" } }]),
            component("b", [{ expression: "(GPL-2.0-only OR Apache-2.0)" }])
        ]
    };
    assert.deepEqual(findLicenseViolations(sbom, policy), []);
});

test("reports disallowed, partly disallowed and missing licenses", () => {
    const sbom = {
        components: [
            component("c", [{ license: { id: "SSPL-1.0" } }]),
            component("d", [{ expression: "MIT AND SSPL-1.0" }]),
            component("e", [])
        ]
    };
    assert.deepEqual(findLicenseViolations(sbom, policy), [
        "c@1.0.0: SSPL-1.0",
        "d@1.0.0: MIT AND SSPL-1.0",
        "e@1.0.0: no license declared"
    ]);
});

test("rejects a grouped expression that requires a disallowed license", () => {
    const sbom = {
        components: [component("f", [{ expression: "(MIT OR Apache-2.0) AND SSPL-1.0" }])]
    };
    assert.deepEqual(findLicenseViolations(sbom, policy), [
        "f@1.0.0: (MIT OR Apache-2.0) AND SSPL-1.0"
    ]);
});

test("skips packages listed as exceptions", () => {
    const sbom = {
        components: [component("excused", [{ license: { id: "SSPL-1.0" } }])]
    };
    assert.deepEqual(findLicenseViolations(sbom, policy), []);
});
