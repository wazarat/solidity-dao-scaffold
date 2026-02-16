# Scaffold-ETH 2 + OpenClaw Telegram Operator

A **safe, human-in-the-loop** Solidity development environment with an AI-powered Telegram operator.

---

## 🎯 OVERVIEW

This project combines:
- **Scaffold-ETH 2** - Full-stack Ethereum development framework
- **OpenClaw Operator** - AI-powered Telegram bot for code assistance
- **Strict Safety Constraints** - No auto-deploy, no wallet automation, human approval required

### What This System Does

✅ **Research Assistant** - Searches ETHSkills for best practices  
✅ **Code Writer** - Proposes and writes Solidity contracts  
✅ **Test Generator** - Creates comprehensive test suites  
✅ **Security Reviewer** - Runs security checklists  
✅ **Documentation** - Generates specs and PR notes  

### What This System Does NOT Do

❌ Deploy contracts automatically  
❌ Sign transactions  
❌ Manage wallets or private keys  
❌ Execute shell commands without approval  
❌ Commit directly to main branch  
❌ Auto-merge pull requests  

---

## 📁 PROJECT STRUCTURE

```
windsurf-project-3/
├── AGENT_RULES.md              # Agent behavior constraints (READ THIS FIRST)
├── SPEC.md                     # Specification template
├── SECURITY.md                 # Security checklist for all contracts
├── README.md                   # This file
│
├── docs/
│   ├── AGENT_BEHAVIOR.md       # Agent architecture and workflows
│   └── PR_NOTES_TEMPLATE.md    # Pull request notes template
│
├── openclaw/
│   ├── docker-compose.yml      # OpenClaw operator Docker config
│   ├── .env.example            # Environment variables template
│   ├── README.md               # OpenClaw setup instructions
│   └── logs/                   # Operator logs
│
├── scripts/
│   ├── fetch_ethskills.sh      # Bash script to fetch ETHSkills
│   └── fetch_ethskills.js      # Node.js script to fetch ETHSkills
│
├── ethskills_cache/
│   └── README.md               # Cached SKILL.md files for offline use
│
└── packages/
    ├── foundry/                # Smart contracts and tests (Solidity-only)
    └── nextjs/                 # Frontend application
```

---

## 🚀 QUICK START

### Prerequisites

1. **Node.js** (v18 or higher)
2. **Yarn** (v3+, managed via Corepack)
3. **Foundry** (forge, anvil, cast) - [Install](https://book.getfoundry.sh/getting-started/installation)
4. **Docker & Docker Compose** (for OpenClaw operator)
5. **Git**

### Step 1: Install Yarn

```bash
# Install Yarn globally
npm install -g yarn

# Verify installation
yarn --version
```

### Step 2: Install Dependencies

```bash
# Enable Corepack (for Yarn 3)
corepack enable

# Install dependencies
yarn install
```

### Step 3: Make Scripts Executable

```bash
# Make ETHSkills fetcher executable
chmod +x scripts/fetch_ethskills.sh
```

### Step 4: Configure OpenClaw Operator

```bash
# Navigate to openclaw directory
cd openclaw

# Copy environment template
cp .env.example .env

# Edit .env with your credentials
nano .env
```

Fill in:
- `TELEGRAM_BOT_TOKEN` - Get from [@BotFather](https://t.me/BotFather)
- `TELEGRAM_ALLOWED_USER_ID` - Get from [@userinfobot](https://t.me/userinfobot)
- `OPENAI_API_KEY` or `ANTHROPIC_API_KEY` - Your LLM API key

### Step 5: Start Services

```bash
# Terminal 1: Start local blockchain
yarn chain

# Terminal 2: Deploy contracts (after writing them)
yarn deploy

# Terminal 3: Start frontend
yarn start

# Terminal 4: Start OpenClaw operator
cd openclaw
docker-compose up -d
docker-compose logs -f
```

---

## 💬 USING THE TELEGRAM OPERATOR

### First Time Setup

1. Find your bot on Telegram (search for the bot name you created)
2. Send `/start` to begin
3. Only your allowlisted Telegram User ID can interact with the bot

### Example Commands

#### 1. Research Request
```
What are the best practices for ERC20 staking contracts?
```

**Agent Response:**
- Searches ETHSkills cache
- Provides best practices
- Lists security considerations
- Cites references

---

#### 2. Create Contract (Full Workflow)
```
Create a minimal ERC20 staking contract with tests in a new branch. 
Do not deploy. Produce PR notes and security review.
```

**Agent Workflow:**
1. **Spec Agent** creates `specs/erc20-staking.md`
2. **Research Agent** searches for staking patterns
3. **Builder Agent** creates feature branch and writes:
   - `packages/foundry/src/StakingContract.sol`
   - `packages/foundry/test/StakingContract.t.sol`
4. **Reviewer Agent** runs security checklist
5. **Agent** generates PR notes
6. **YOU** review and approve/request changes

---

#### 3. Security Review Request
```
Review the StakingContract.sol file and complete the SECURITY.md checklist.
Flag any vulnerabilities.
```

**Agent Response:**
- Runs complete SECURITY.md checklist
- Identifies vulnerabilities
- Proposes mitigations
- Generates report

---

#### 4. Specification Request
```
Create a SPEC.md for a governance token with:
- 18 decimals
- 1 million total supply
- Burnable
- Pausable by owner
```

**Agent Response:**
- Creates detailed specification
- Defines acceptance criteria
- Outlines test plan
- Lists security considerations

---

## 📋 WORKFLOW EXAMPLE

### Complete Feature Development

**Step 1: User Request (Telegram)**
```
Create an ERC721 NFT collection with minting functionality
```

**Step 2: Spec Agent**
- Creates `specs/nft-collection.md`
- Defines requirements and acceptance criteria
- Waits for your approval

**Step 3: Research Agent**
- Searches ETHSkills for ERC721 patterns
- Proposes using OpenZeppelin ERC721
- Lists security considerations

**Step 4: Builder Agent**
```bash
# Agent creates feature branch
git checkout -b feature/nft-collection

# Agent writes contracts
packages/foundry/src/NFTCollection.sol

# Agent writes tests
packages/foundry/test/NFTCollection.t.sol

# Agent commits
git commit -m "feat: implement NFT collection contract"
```

**Step 5: Reviewer Agent**
- Completes SECURITY.md checklist
- Runs tests
- Generates PR notes using template

**Step 6: Human Review (YOU)**
- Review PR notes
- Review code changes
- Run tests locally: `yarn test`
- Approve or request changes

**Step 7: Merge (YOU)**
```bash
# Review the PR
git checkout feature/nft-collection
yarn test

# If approved, merge
git checkout main
git merge feature/nft-collection
```

---

## 🔒 SECURITY & SAFETY

### Hard Constraints (Enforced)

1. ✅ **No Private Keys** - Never requested or stored
2. ✅ **No Auto-Deploy** - All deployments require manual execution
3. ✅ **No Auto-Sign** - No transaction signing automation
4. ✅ **No Shell Commands** - Commands require explicit approval
5. ✅ **Feature Branches Only** - Never commits to main
6. ✅ **Human-in-the-Loop** - All critical actions require approval

### Security Checklist

Every contract must pass:
- ✅ Reentrancy check
- ✅ Access control review
- ✅ Integer overflow/underflow protection
- ✅ External call safety
- ✅ Input validation
- ✅ Token handling (if applicable)
- ✅ Gas optimization review

See [`SECURITY.md`](./SECURITY.md) for complete checklist.

---

## 📚 DOCUMENTATION

### Core Documents

- **[AGENT_RULES.md](./AGENT_RULES.md)** - Agent behavior rules and constraints
- **[SECURITY.md](./SECURITY.md)** - Security checklist for all contracts
- **[SPEC.md](./SPEC.md)** - Specification template
- **[docs/AGENT_BEHAVIOR.md](./docs/AGENT_BEHAVIOR.md)** - Agent architecture
- **[docs/PR_NOTES_TEMPLATE.md](./docs/PR_NOTES_TEMPLATE.md)** - PR notes template
- **[openclaw/README.md](./openclaw/README.md)** - OpenClaw setup guide

### Foundry & Next.js Docs

- [Foundry Book](https://book.getfoundry.sh/)
- [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/)
- [Next.js Documentation](https://nextjs.org/docs)

---

## 🛠️ COMMANDS

### Blockchain (Foundry/Anvil)

```bash
# Start local Anvil node
yarn chain

# Build contracts
yarn build

# Deploy contracts to local network
yarn deploy

# Deploy dry run (simulation)
yarn deploy:dry
```

### Frontend

```bash
# Start Next.js development server
yarn start

# Build for production
yarn build

# Run production build
yarn serve
```

### Testing (Foundry)

```bash
# Run all tests
yarn test

# Run tests with verbose output
yarn test:verbose

# Run tests with gas report
yarn test:gas

# Run coverage
yarn coverage

# Run specific test (directly with forge)
forge test --match-contract StakingTest --root packages/foundry
```

### ETHSkills Cache

```bash
# Fetch default SKILL.md
cd scripts
./fetch_ethskills.sh

# Fetch specific URLs
./fetch_ethskills.sh https://ethskills.com/SKILL.md

# Force refresh cache
./fetch_ethskills.sh --force

# Using Node.js version
node fetch_ethskills.js
```

### OpenClaw Operator

```bash
# Start operator
cd openclaw
docker-compose up -d

# View logs
docker-compose logs -f

# Stop operator
docker-compose down

# Restart operator
docker-compose restart
```

---

## 🐛 TROUBLESHOOTING

### Yarn Not Installed

**Error:** `Yarn is not installed`

**Solution:**
```bash
npm install -g yarn
yarn --version
```

### OpenClaw Not Responding

**Check logs:**
```bash
cd openclaw
docker-compose logs -f
```

**Common issues:**
- Invalid `TELEGRAM_BOT_TOKEN`
- Wrong `TELEGRAM_ALLOWED_USER_ID`
- Missing API key (OpenAI/Anthropic)

### Tests Failing

```bash
# Clean and reinstall
yarn clean
yarn install

# Run tests again
yarn test
```

### Port Already in Use

```bash
# Kill process on port 3000 (frontend)
lsof -ti:3000 | xargs kill -9

# Kill process on port 8545 (Hardhat node)
lsof -ti:8545 | xargs kill -9
```

---

## 🎓 LEARNING RESOURCES

### Solidity & Smart Contracts
- [Solidity Documentation](https://docs.soliditylang.org/)
- [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/)
- [Consensys Smart Contract Best Practices](https://consensys.github.io/smart-contract-best-practices/)
- [ETHSkills](https://ethskills.com/)

### Security
- [SWC Registry](https://swcregistry.io/)
- [Slither](https://github.com/crytic/slither)
- [Trail of Bits Building Secure Contracts](https://github.com/crytic/building-secure-contracts)

### Scaffold-ETH 2
- [Scaffold-ETH 2 Docs](https://docs.scaffoldeth.io/)
- [Scaffold-ETH 2 GitHub](https://github.com/scaffold-eth/scaffold-eth-2)

---

## ⚠️ IMPORTANT REMINDERS

1. **Never commit `.env` files** - Contains sensitive credentials
2. **Always test on testnet first** - Before mainnet deployment
3. **Review all agent code** - Human review is mandatory
4. **Use feature branches** - Never commit directly to main
5. **Run security checklist** - For every contract
6. **Keep API keys secure** - Rotate regularly

---

## 🤝 CONTRIBUTING

### Branch Naming Convention

- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation updates
- `refactor/` - Code refactoring
- `test/` - Test additions/updates

### Commit Message Format

```
type(scope): description

[optional body]

[optional footer]
```

**Types:** `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

**Example:**
```
feat(staking): implement ERC20 staking contract

- Add stake/unstake functionality
- Implement reward calculations
- Add comprehensive tests
- Complete security checklist
```

---

## 📄 LICENSE

This project is licensed under the MIT License.

---

## 🆘 SUPPORT

### Getting Help

1. **Check documentation** - Start with [AGENT_RULES.md](./AGENT_RULES.md)
2. **Review logs** - `docker-compose logs -f` for operator issues
3. **Test locally** - Use `yarn chain` and `yarn test`
4. **Ask the agent** - Use Telegram to ask questions

### Common Questions

**Q: Can the agent deploy contracts?**  
A: No. All deployments require manual execution by you.

**Q: Can the agent access my wallet?**  
A: No. The agent never requests or handles private keys.

**Q: Can the agent commit to main?**  
A: No. All changes go to feature branches requiring PR review.

**Q: How do I update the agent's behavior?**  
A: Edit [AGENT_RULES.md](./AGENT_RULES.md) and restart the operator.

---

## 🎉 NEXT STEPS

1. ✅ Install Yarn
2. ✅ Initialize Scaffold-ETH 2
3. ✅ Configure OpenClaw operator
4. ✅ Start services
5. ✅ Send your first Telegram message
6. ✅ Build something amazing!

---

**Happy Building! 🚀**
