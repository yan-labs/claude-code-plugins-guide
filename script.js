// MCP Servers and Plugins Data (2026)
const plugins = [
    // Coding
    { name: 'context7', description: 'Enhanced context management for longer conversations', category: 'coding', stars: 8500, difficulty: 'beginner' },
    { name: 'sequential-thinking', description: 'Step-by-step reasoning and problem solving', category: 'coding', stars: 12300, difficulty: 'beginner' },
    { name: 'github', description: 'Repository management, issues, PRs', category: 'coding', stars: 28000, difficulty: 'intermediate' },
    { name: 'vscode', description: 'Edit and manage VS Code files', category: 'coding', stars: 15600, difficulty: 'intermediate' },
    { name: 'docker', description: 'Container management and operations', category: 'coding', stars: 9200, difficulty: 'advanced' },

    // Research
    { name: 'Firecrawl', description: 'Web scraping and data extraction', category: 'research', stars: 18500, difficulty: 'intermediate' },
    { name: 'mem0', description: 'Long-term memory across sessions', category: 'research', stars: 22100, difficulty: 'intermediate' },
    { name: 'brave-search', description: 'Web search via Brave API', category: 'research', stars: 6700, difficulty: 'beginner' },
    { name: 'arxiv', description: 'Access arXiv research papers', category: 'research', stars: 4100, difficulty: 'beginner' },
    { name: 'puppeteer', description: 'Browser automation for research', category: 'research', stars: 14300, difficulty: 'advanced' },

    // Automation
    { name: 'browser-tools', description: 'Browser automation and control', category: 'automation', stars: 19800, difficulty: 'intermediate' },
    { name: 'filesystem', description: 'File and directory operations', category: 'automation', stars: 32000, difficulty: 'beginner' },
    { name: 'slack', description: 'Send messages to Slack', category: 'automation', stars: 5400, difficulty: 'beginner' },
    { name: 'sendgrid', description: 'Email automation', category: 'automation', stars: 3800, difficulty: 'intermediate' },
    { name: 'notion', description: 'Notion workspace integration', category: 'automation', stars: 11200, difficulty: 'intermediate' },

    // Memory
    { name: 'mem0', description: 'AI memory layer for personalization', category: 'memory', stars: 22100, difficulty: 'intermediate' },
    { name: 'sqlite', description: 'Local database for memories', category: 'memory', stars: 8900, difficulty: 'beginner' },
    { name: 'redis', description: 'In-memory cache for sessions', category: 'memory', stars: 7600, difficulty: 'advanced' },

    // Browser
    { name: 'playwright', description: 'Browser automation framework', category: 'browser', stars: 14200, difficulty: 'intermediate' },
    { name: 'puppeteer', description: 'Headless Chrome control', category: 'browser', stars: 112000, difficulty: 'intermediate' },
    { name: 'chrome-devtools', description: 'Chrome DevTools protocol', category: 'browser', stars: 8900, difficulty: 'advanced' },
];

// Render plugins table
function renderPlugins(data) {
    const tbody = document.getElementById('pluginsBody');
    tbody.innerHTML = '';

    if (data.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--text-muted);">No plugins found</td></tr>';
        return;
    }

    data.forEach(plugin => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${plugin.name}</strong></td>
            <td>${plugin.description}</td>
            <td><span class="category-tag category-${plugin.category}">${plugin.category}</span></td>
            <td class="stars">★ ${plugin.stars.toLocaleString()}</td>
            <td class="difficulty-${plugin.difficulty}">${plugin.difficulty}</td>
        `;
        tbody.appendChild(row);
    });
}

// Filter plugins
function filterPlugins() {
    const search = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    const difficulty = document.getElementById('difficultyFilter').value;

    let filtered = plugins.filter(plugin => {
        const matchSearch = plugin.name.toLowerCase().includes(search) ||
                          plugin.description.toLowerCase().includes(search);
        const matchCategory = category === 'all' || plugin.category === category;
        const matchDifficulty = difficulty === 'all' || plugin.difficulty === difficulty;
        return matchSearch && matchCategory && matchDifficulty;
    });

    renderPlugins(filtered);
}

// Event listeners
document.getElementById('searchInput').addEventListener('input', filterPlugins);
document.getElementById('categoryFilter').addEventListener('change', filterPlugins);
document.getElementById('difficultyFilter').addEventListener('change', filterPlugins);

// Initial render
renderPlugins(plugins);