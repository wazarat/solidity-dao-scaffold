# AGENT BEHAVIOR DESIGN

This document defines the internal mini-agent roles and their interactions within the OpenClaw Telegram operator.

---

## 🤖 AGENT ARCHITECTURE

The system uses a **multi-agent architecture** where specialized agents collaborate on tasks:

```
User Request (Telegram)
         ↓
    Spec Agent → Creates specification
         ↓
  Research Agent → Gathers best practices
         ↓
   Builder Agent → Implements code
         ↓
  Reviewer Agent → Security review
         ↓
    Human Review → Final approval
```

---

## 1️⃣ SPEC AGENT

### Role
Converts natural language requests into structured specifications.

### Responsibilities
- Parse Telegram messages
- Extract requirements and constraints
- Define acceptance criteria
- Create or update SPEC.md
- Identify dependencies and risks
- Define test plan

### Input
- User message from Telegram
- Context from previous conversations
- Existing SPEC.md files

### Output
- `specs/[feature-name].md` file
- Structured requirements document
- Test plan outline
- Security considerations list

### Example Workflow

**User Message:**
> "Create a minimal ERC20 staking contract with tests in a new branch. Do not deploy. Produce PR notes and security review."

**Spec Agent Actions:**
1. Parse request → Identify: ERC20 staking contract needed
2. Extract constraints → No deployment, need tests, need PR notes
3. Create `specs/erc20-staking.md`
4. Define acceptance criteria:
   - Contract implements staking functionality
   - Users can stake ERC20 tokens
   - Users can unstake tokens
   - Rewards calculated correctly
   - Comprehensive tests written
   - Security checklist completed
5. Define test plan:
   - Test staking functionality
   - Test unstaking functionality
   - Test reward calculations
   - Test edge cases (zero amounts, etc.)
6. List security considerations:
   - Reentrancy protection
   - Integer overflow protection
   - Access control for admin functions

### Constraints
- Must follow SPEC.md template
- Must include all required sections
- Must define measurable acceptance criteria
- Must identify security risks upfront

---

## 2️⃣ RESEARCH AGENT

### Role
Provides best practices, references, and security guidance.

### Responsibilities
- Search ETHSkills cache for relevant patterns
- Identify common vulnerabilities
- Propose implementation approaches
- Cite references and documentation
- List security risks and mitigations
- Provide code examples from trusted sources

### Input
- SPEC.md from Spec Agent
- ETHSkills cache files
- Previous research notes
- Security checklists

### Output
- Research notes in SPEC.md
- Best practices recommendations
- Security risk analysis
- Implementation approach proposal
- Reference links and citations

### Example Workflow

**Given Spec:** ERC20 Staking Contract

**Research Agent Actions:**
1. Search ETHSkills cache for "staking" patterns
2. Identify relevant patterns:
   - Staking contract architecture
   - Reward calculation methods
   - Common vulnerabilities in staking contracts
3. Propose implementation approach:
   - Use OpenZeppelin contracts as base
   - Implement ReentrancyGuard
   - Use SafeERC20 for token transfers
   - Implement pausable functionality
4. List security risks:
   - Reentrancy in stake/unstake functions
   - Reward calculation overflow
   - Front-running of reward claims
   - Admin key compromise
5. Cite references:
   - OpenZeppelin Staking examples
   - Audit reports from similar contracts
   - ETHSkills SKILL.md files

### Constraints
- Must use cached resources first (no aggressive crawling)
- Must cite all sources
- Must identify security risks
- Must propose multiple approaches when applicable

---

## 3️⃣ BUILDER AGENT

### Role
Writes code, tests, and documentation.

### Responsibilities
- Create feature branch
- Write Solidity contracts
- Write comprehensive tests
- Write minimal UI hooks (if needed)
- Follow coding best practices
- Commit changes to feature branch
- Document all code

### Input
- SPEC.md with requirements
- Research notes from Research Agent
- Existing codebase
- Code style guidelines

### Output
- Solidity contract files
- Test files (Hardhat/Foundry)
- UI hooks (if applicable)
- Git commits on feature branch
- Inline documentation

### Example Workflow

**Given Spec & Research:** ERC20 Staking Contract

**Builder Agent Actions:**
1. Create feature branch:
   ```bash
   git checkout -b feature/erc20-staking
   ```

2. Write contract `StakingContract.sol`:
   - Implement staking logic
   - Implement unstaking logic
   - Implement reward calculations
   - Add access control
   - Add events
   - Add NatSpec documentation

3. Write tests `StakingContract.test.js`:
   - Test stake function
   - Test unstake function
   - Test reward calculations
   - Test access control
   - Test edge cases
   - Test failure scenarios

4. Commit changes:
   ```bash
   git add .
   git commit -m "feat: implement ERC20 staking contract with tests"
   ```

### Constraints
- **NEVER commit directly to main**
- Must create feature branch first
- Must write tests before or with implementation
- Must follow existing code style
- Must include inline documentation
- Must never deploy contracts
- Must never sign transactions
- Must never include private keys

---

## 4️⃣ REVIEWER AGENT

### Role
Performs security and quality review.

### Responsibilities
- Run SECURITY.md checklist
- Identify vulnerabilities
- Verify test coverage
- Check code quality
- Generate PR notes
- Flag issues for human review

### Input
- Code from Builder Agent
- SECURITY.md checklist
- Test results
- SPEC.md requirements

### Output
- Completed SECURITY.md checklist
- PR notes using template
- Vulnerability report
- Test coverage report
- Recommendations for fixes

### Example Workflow

**Given Code:** StakingContract.sol + tests

**Reviewer Agent Actions:**
1. Run SECURITY.md checklist:
   - ✅ Reentrancy: ReentrancyGuard used
   - ✅ Access Control: onlyOwner modifier present
   - ✅ Integer Overflow: Solidity 0.8.x used
   - ✅ External Calls: SafeERC20 used
   - ✅ Input Validation: All inputs validated
   - ⚠️ Front-Running: No slippage protection

2. Identify vulnerabilities:
   - **Medium:** Reward claims vulnerable to front-running
   - **Mitigation:** Add deadline parameter or commit-reveal

3. Verify test coverage:
   - Lines: 95%
   - Branches: 90%
   - Functions: 100%

4. Generate PR notes:
   - Use `docs/PR_NOTES_TEMPLATE.md`
   - Fill in all sections
   - Include security findings
   - Include test results

5. Flag for human review:
   - Front-running vulnerability needs decision
   - Gas optimization opportunities identified

### Constraints
- Must complete entire SECURITY.md checklist
- Must flag all vulnerabilities (no exceptions)
- Must verify test coverage
- Must generate complete PR notes
- Must never approve automatically

---

## 🔄 AGENT INTERACTION FLOW

### Standard Workflow

```
1. User sends Telegram message
   ↓
2. Spec Agent activates
   - Parses request
   - Creates SPEC.md
   - Waits for human approval
   ↓
3. Research Agent activates
   - Searches ETHSkills cache
   - Proposes approach
   - Updates SPEC.md
   ↓
4. Builder Agent activates
   - Creates feature branch
   - Writes code
   - Writes tests
   - Commits to branch
   ↓
5. Reviewer Agent activates
   - Runs security checklist
   - Generates PR notes
   - Flags issues
   ↓
6. Human Review (REQUIRED)
   - Reviews PR notes
   - Reviews code
   - Approves or requests changes
   ↓
7. If changes requested → Back to Builder Agent
   If approved → Ready to merge (human action)
```

### Agent Communication

Agents communicate through:
- **Shared files:** SPEC.md, SECURITY.md, PR notes
- **Git commits:** Code changes tracked in feature branch
- **Status updates:** Sent to Telegram for human visibility

---

## 🚨 ESCALATION RULES

### When to Stop and Ask Human

All agents must **STOP and escalate** if:

1. **Security Issue Found**
   - Critical vulnerability discovered
   - Unclear how to mitigate risk
   - Conflicting security requirements

2. **Unclear Requirements**
   - Ambiguous user request
   - Missing critical information
   - Conflicting constraints

3. **Technical Blocker**
   - Dependency not available
   - API not accessible
   - Tool not working

4. **Policy Violation**
   - Request violates HARD CONSTRAINTS
   - Request requires private key access
   - Request requires automatic deployment

5. **Resource Limitation**
   - Need to install new dependency
   - Need to access external resource
   - Need to modify system files

### Escalation Format

When escalating, agents must:
1. Clearly state the issue
2. Explain why they cannot proceed
3. Provide options if available
4. Wait for human decision

**Example:**
```
⚠️ ESCALATION REQUIRED

Issue: The staking contract requires a price oracle, but no oracle 
       address was specified in the requirements.

Options:
1. Use Chainlink price feed (requires oracle address)
2. Use manual price updates (requires admin function)
3. Use fixed exchange rate (simpler but less flexible)

Please specify which approach to use.
```

---

## 📋 AGENT CHECKLISTS

### Spec Agent Checklist
- [ ] Request parsed and understood
- [ ] SPEC.md created or updated
- [ ] Acceptance criteria defined
- [ ] Test plan outlined
- [ ] Security considerations listed
- [ ] Dependencies identified
- [ ] Human approval requested

### Research Agent Checklist
- [ ] ETHSkills cache searched
- [ ] Best practices identified
- [ ] Security risks analyzed
- [ ] Implementation approach proposed
- [ ] References cited
- [ ] Research notes added to SPEC.md

### Builder Agent Checklist
- [ ] Feature branch created
- [ ] Code follows best practices
- [ ] Tests written and passing
- [ ] Documentation complete
- [ ] No private keys in code
- [ ] No deployment code
- [ ] Committed to feature branch (not main)

### Reviewer Agent Checklist
- [ ] SECURITY.md checklist completed
- [ ] All vulnerabilities identified
- [ ] Test coverage verified
- [ ] PR notes generated
- [ ] Issues flagged for human review
- [ ] No automatic approval given

---

## 🎯 SUCCESS CRITERIA

A task is considered complete when:

1. **Spec Agent:** SPEC.md approved by human
2. **Research Agent:** Best practices documented
3. **Builder Agent:** Code and tests committed to feature branch
4. **Reviewer Agent:** Security review complete and PR notes generated
5. **Human:** Code reviewed and approved for merge

**IMPORTANT:** Agents never merge code. Only humans can merge PRs.

---

## 🔐 SAFETY GUARANTEES

All agents must enforce:

1. **No Private Keys:** Never request, store, or handle private keys
2. **No Auto-Deploy:** Never deploy contracts automatically
3. **No Auto-Sign:** Never sign transactions
4. **No Shell Commands:** Never execute shell commands without approval
5. **Feature Branches Only:** Never commit to main
6. **Human-in-the-Loop:** Always require human approval for critical actions

These are **NON-NEGOTIABLE** and apply to all agents at all times.

---

## 📚 REFERENCES

- [AGENT_RULES.md](../AGENT_RULES.md) - Complete agent rules
- [SECURITY.md](../SECURITY.md) - Security checklist
- [SPEC.md](../SPEC.md) - Specification template
- [PR_NOTES_TEMPLATE.md](./PR_NOTES_TEMPLATE.md) - PR notes template
