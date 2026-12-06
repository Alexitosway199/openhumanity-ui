import next from "eslint-config-next";
const config = [...next, { ignores: [".next/**", "out/**", "node_modules/**", "packages/**", "scripts/**", "tests/**", "test-results/**", "playwright-report/**"] }, { rules: { "react-hooks/set-state-in-effect": "off" } }];
export default config;
