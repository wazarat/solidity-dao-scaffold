# SETUP COMMANDS

**DO NOT EXECUTE THESE COMMANDS YET - REVIEW FIRST**

This file contains all commands needed to set up the project. Review each section and execute commands only after approval.

---

## 1️⃣ INSTALL YARN

```bash
# Install Yarn globally
npm install -g yarn

# Verify installation
yarn --version
```

**Expected output:** Version 1.22.0 or higher (recommended 3.0.0+)

---

## 2️⃣ INITIALIZE SCAFFOLD-ETH 2

```bash
# Navigate to project directory
cd /Users/wazarat/CascadeProjects/windsurf-project-3

# Initialize Scaffold-ETH 2 with Hardhat template
npx create-eth@latest . --template hardhat

# Install dependencies
yarn install
```

**Note:** This will create the following structure:
- `packages/hardhat/` - Smart contracts and tests
- `packages/nextjs/` - Frontend application
- Configuration files for Hardhat, Next.js, etc.

---

## 3️⃣ MAKE SCRIPTS EXECUTABLE

```bash
# Make ETHSkills fetcher scripts executable
chmod +x scripts/fetch_ethskills.sh
```

---

## 4️⃣ CONFIGURE OPENCLAW OPERATOR

```bash
# Navigate to openclaw directory
cd openclaw

# Copy environment template
cp .env.example .env

# Edit .env file (use your preferred editor)
nano .env
# OR
vim .env
# OR
code .env
```

**Required values in .env:**
```env
TELEGRAM_BOT_TOKEN=your_bot_token_here
TELEGRAM_ALLOWED_USER_ID=your_user_id_here
OPENAI_API_KEY=your_openai_key_here
```

**How to get these values:**
1. **TELEGRAM_BOT_TOKEN:**
   - Message [@BotFather](https://t.me/BotFather) on Telegram
   - Send `/newbot` and follow prompts
   - Copy the token provided

2. **TELEGRAM_ALLOWED_USER_ID:**
   - Message [@userinfobot](https://t.me/userinfobot) on Telegram
   - Copy your numeric user ID

3. **OPENAI_API_KEY:**
   - Get from [OpenAI Platform](https://platform.openai.com/api-keys)
   - OR use `ANTHROPIC_API_KEY` for Claude

---

## 5️⃣ START SERVICES

### Terminal 1: Start Local Blockchain

```bash
cd /Users/wazarat/CascadeProjects/windsurf-project-3
yarn chain
```

**Expected output:**
```
Started HTTP and WebSocket JSON-RPC server at http://127.0.0.1:8545/
```

**Keep this terminal running.**

---

### Terminal 2: Deploy Contracts (After Writing Them)

```bash
cd /Users/wazarat/CascadeProjects/windsurf-project-3
yarn deploy
```

**Note:** This will deploy contracts to your local network. Only run after you've written contracts.

---

### Terminal 3: Start Frontend

```bash
cd /Users/wazarat/CascadeProjects/windsurf-project-3
yarn start
```

**Expected output:**
```
ready - started server on 0.0.0.0:3000, url: http://localhost:3000
```

**Access frontend at:** http://localhost:3000

---

### Terminal 4: Start OpenClaw Operator

```bash
cd /Users/wazarat/CascadeProjects/windsurf-project-3/openclaw
docker-compose up -d

# View logs
docker-compose logs -f
```

**Expected output:**
```
openclaw-safe-operator | OpenClaw operator started
openclaw-safe-operator | Connected to Telegram
openclaw-safe-operator | Listening for messages...
```

---

## 6️⃣ VERIFY SETUP

### Check Local Blockchain

```bash
# In a new terminal
curl http://localhost:8545 -X POST -H "Content-Type: application/json" --data '{"jsonrpc":"2.0","method":"eth_blockNumber","params":[],"id":1}'
```

**Expected:** JSON response with block number

---

### Check Frontend

Open browser: http://localhost:3000

**Expected:** Scaffold-ETH 2 homepage

---

### Check OpenClaw Operator

1. Open Telegram
2. Find your bot (search for bot name)
3. Send: `/start`
4. Send: `Hello, are you working?`

**Expected:** Bot responds with greeting and confirmation

---

## 7️⃣ FETCH ETHSKILLS (OPTIONAL)

```bash
cd /Users/wazarat/CascadeProjects/windsurf-project-3/scripts

# Fetch default SKILL.md
./fetch_ethskills.sh

# OR using Node.js
node fetch_ethskills.js
```

**Expected output:**
```
ETHSkills Fetcher
=================
📥 Fetching: https://ethskills.com/SKILL.md
✅ Saved: ethskills_com_SKILL_md.md (12345 bytes)
```

---

## 8️⃣ TEST THE SYSTEM

### Send Test Message to Telegram Bot

```
Create a minimal ERC20 staking contract with tests in a new branch. 
Do not deploy. Produce PR notes and security review.
```

**Expected workflow:**
1. Spec Agent creates specification
2. Research Agent searches ETHSkills
3. Builder Agent writes code and tests
4. Reviewer Agent runs security checklist
5. Agent sends PR notes for your review

---

## 🛑 STOPPING SERVICES

### Stop Frontend
```bash
# In Terminal 3, press Ctrl+C
```

### Stop Local Blockchain
```bash
# In Terminal 1, press Ctrl+C
```

### Stop OpenClaw Operator
```bash
cd /Users/wazarat/CascadeProjects/windsurf-project-3/openclaw
docker-compose down
```

---

## 🔄 RESTARTING SERVICES

### Restart Everything
```bash
# Terminal 1
cd /Users/wazarat/CascadeProjects/windsurf-project-3
yarn chain

# Terminal 2 (wait for chain to start)
yarn deploy

# Terminal 3
yarn start

# Terminal 4
cd openclaw
docker-compose restart
```

---

## 🐛 TROUBLESHOOTING COMMANDS

### Clean Install
```bash
cd /Users/wazarat/CascadeProjects/windsurf-project-3
rm -rf node_modules
yarn install
```

### Reset Hardhat
```bash
cd /Users/wazarat/CascadeProjects/windsurf-project-3
yarn hardhat clean
```

### View OpenClaw Logs
```bash
cd /Users/wazarat/CascadeProjects/windsurf-project-3/openclaw
docker-compose logs -f
```

### Check Running Processes
```bash
# Check port 3000 (frontend)
lsof -i :3000

# Check port 8545 (Hardhat)
lsof -i :8545

# Kill process on port
lsof -ti:3000 | xargs kill -9
```

---

## ✅ VERIFICATION CHECKLIST

After running all commands, verify:

- [ ] Yarn installed (`yarn --version`)
- [ ] Scaffold-ETH 2 initialized (packages/ directory exists)
- [ ] Dependencies installed (node_modules/ exists)
- [ ] OpenClaw configured (openclaw/.env exists)
- [ ] Local blockchain running (http://localhost:8545)
- [ ] Frontend running (http://localhost:3000)
- [ ] OpenClaw operator running (docker-compose ps shows "Up")
- [ ] Telegram bot responding (send test message)
- [ ] ETHSkills cache populated (ethskills_cache/ has files)

---

## 📝 NOTES

1. **Run commands in order** - Some commands depend on previous steps
2. **Keep terminals open** - Services need to stay running
3. **Review .env file** - Never commit with real credentials
4. **Test on testnet first** - Before any mainnet deployment
5. **Read AGENT_RULES.md** - Understand agent constraints

---

## 🎉 READY TO GO!

Once all services are running, you can:
1. Send requests to Telegram bot
2. Develop contracts in `packages/hardhat/contracts/`
3. Write tests in `packages/hardhat/test/`
4. Build frontend in `packages/nextjs/`
5. Follow the branch-per-task workflow

**Happy building! 🚀**
