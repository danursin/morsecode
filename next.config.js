module.exports = {
    // Stop "next dev" from writing an AGENTS.md file into the repo.
    agentRules: false,
    experimental: { agentUpgrade: false },
    turbopack: {
        // semantic-ui-css ships one invalid selector ("...:after .header"), which Turbopack's CSS parser reports as a build error.
        // Browsers have always discarded that rule, and so does the build, so only that specific report is silenced.
        ignoreIssue: [
            {
                path: "**/node_modules/semantic-ui-css/semantic.min.css",
                title: "Parsing CSS source code failed",
                description: /^Pseudo-elements like '::before' or '::after' can't be followed by selectors/
            }
        ]
    }
};
