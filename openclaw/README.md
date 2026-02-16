# OpenClaw Telegram Operator - Safe Mode

OpenClaw AI assistant configured for safe, human-in-the-loop Solidity development.

---

## 🔒 SAFETY FEATURES

### ✅ What It CAN Do
- Act as a Solidity research assistant
- Search ETHSkills cache for best practices
- Propose code changes and write to files
- Create feature branches
- Generate specs and PR notes
- Run security checklists

### ❌ What It CANNOT Do
- Deploy contracts automatically
- Sign transactions
- Execute shell commands without approval
- Access files outside the workspace
- Commit directly to main branch

---

## 📋 PREREQUISITES

1. **Node.js** v22 or higher
2. **Telegram Bot Token** from [@BotFather](https://t.me/BotFather)
3. **Your Telegram User ID** from [@userinfobot](https://t.me/userinfobot)
4. **LLM API Key** (OpenAI, Anthropic, or OpenRouter)

---

## 🚀 SETUP

### Step 1: Install OpenClaw

```bash
npm install -g openclaw@latest
```

### Step 2: Run Onboarding Wizard

```bash
openclaw onboard --install-daemon
```

Follow the prompts to:
- Accept security warning
- Configure your LLM provider (OpenAI/Anthropic/OpenRouter)
- Install the Gateway daemon

### Step 3: Add Telegram Channel

```bash
openclaw channel add telegram
```

Enter your Telegram Bot Token when prompted.

### Step 4: Configure Workspace

```bash
openclaw config set workspace.path /Users/wazarat/CascadeProjects/windsurf-project-3
```

### Step 5: Verify Setup

```bash
openclaw doctor
```

### Step 6: Start Gateway (if not running)

```bash
openclaw gateway --port 18789 --verbose
```

---

## 💬 USAGE

### First Message

Send a message to your bot on Telegram. If using pairing mode, you'll receive a code.

Approve yourself:
```bash
openclaw pairing approve telegram YOUR_CODE
```

### Example Commands

```
# Research request
What are the best practices for ERC20 staking?

# Create contract
Create a minimal ERC20 staking contract with tests in a new branch.
Do not deploy. Produce PR notes and security review.

# Security review
Review StakingContract.sol and complete the SECURITY.md checklist.
```

---

## 🛠️ MANAGEMENT

### Check Status
```bash
openclaw doctor
```

### View Logs
```bash
openclaw logs
```

### Security Audit
```bash
openclaw security audit --deep
```

### Update OpenClaw
```bash
npm update -g openclaw@latest
openclaw doctor
```

### List Channels
```bash
openclaw channel list
```

---

## 🔍 TROUBLESHOOTING

### Bot Not Responding

1. Check status: `openclaw doctor`
2. Check logs: `openclaw logs`
3. Verify channel: `openclaw channel list`
4. Restart gateway: `openclaw gateway --port 18789`

### Gateway Won't Start

1. Check Node version: `node --version` (needs v22+)
2. Run diagnostics: `openclaw doctor`
3. Reinstall: `npm install -g openclaw@latest`

### User Not Authorized

1. Check pairing mode: `openclaw config get channels.telegram.dmPolicy`
2. Approve user: `openclaw pairing approve telegram CODE`
3. Or add to allowlist: `openclaw config set channels.telegram.allowFrom YOUR_ID`

---

## 🔐 SECURITY NOTES

1. **Use pairing mode** - Requires approval for new users
2. **Workspace isolation** - Set workspace.path to limit file access
3. **Disable shell** - Keep tools.shell.enabled false
4. **Run audits** - `openclaw security audit --deep`
5. **Review changes** - Agent proposes, you approve

---

## 📚 REFERENCES

- [AGENT_RULES.md](../AGENT_RULES.md) - Agent behavior rules
- [SECURITY.md](../SECURITY.md) - Security checklist
- [SPEC.md](../SPEC.md) - Specification template
- [OpenClaw Docs](https://docs.openclaw.ai/) - Official documentation
