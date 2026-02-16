# EXAMPLE TELEGRAM MESSAGE

Once your OpenClaw operator is running, send this message to test the complete workflow:

---

## 📱 TEST MESSAGE

```
Create a minimal ERC20 staking contract with tests in a new branch. 
Do not deploy. Produce PR notes and security review.
```

---

## 🤖 EXPECTED AGENT WORKFLOW

### Step 1: Spec Agent Activates
**Agent Response:**
```
✅ Request received. Creating specification...

I'll create an ERC20 staking contract with the following features:
- Users can stake ERC20 tokens
- Users can unstake tokens
- Reward calculation mechanism
- Owner controls for emergency functions

Creating specs/erc20-staking.md from SPEC.md template...
(SPEC.md template preserved)
```

### Step 2: Research Agent Activates
**Agent Response:**
```
🔍 Researching best practices...

Found relevant patterns in ETHSkills cache:
- Staking contract architecture
- Reentrancy protection requirements
- Reward calculation methods

Key security considerations:
- Use ReentrancyGuard for stake/unstake
- Use SafeERC20 for token transfers
- Implement pausable functionality
- Add access control for admin functions

Proposing implementation approach...
```

### Step 3: Builder Agent Activates
**Agent Response:**
```
🔨 Creating feature branch: feature/erc20-staking

Writing contracts:
✅ StakingContract.sol
✅ StakingContract.t.sol

Committing changes to feature branch...

Files created:
- packages/foundry/src/StakingContract.sol
- packages/foundry/test/StakingContract.t.sol
```

### Step 4: Reviewer Agent Activates
**Agent Response:**
```
🔒 Running security checklist...

SECURITY.md Checklist:
✅ Reentrancy: ReentrancyGuard implemented
✅ Access Control: onlyOwner modifiers present
✅ Integer Overflow: Solidity 0.8.x used
✅ External Calls: SafeERC20 used
✅ Input Validation: All inputs validated
⚠️  Front-Running: Consider adding slippage protection

Test Results:
⏳ Not executed (awaiting approval)
📝 Proposed: 15 test cases written
📝 Coverage: To be verified after running `yarn test`

Generating PR notes...
```

### Step 5: Human Review Required
**Agent Response:**
```
📋 PR NOTES GENERATED

Branch: feature/erc20-staking
Status: Ready for review

Summary:
- Implemented ERC20 staking contract
- Added comprehensive tests (15 test cases - not yet executed)
- Completed security checklist
- One medium-severity consideration flagged

⏳ Tests: Not executed (awaiting approval)
   Run: `yarn test` to verify

⚠️ REVIEW REQUIRED:
Front-running vulnerability in reward claims. 
Recommend adding deadline parameter or commit-reveal scheme.

Next steps:
1. Review code in feature/erc20-staking branch
2. Run tests: yarn test
3. Review security findings
4. Approve or request changes

🚫 NOT DEPLOYED - Manual deployment required after approval.
```

---

## 🎯 WHAT YOU SHOULD SEE

1. **Spec created** - `specs/erc20-staking.md` file
2. **Feature branch** - `feature/erc20-staking` created
3. **Contract written** - `StakingContract.sol` in packages/hardhat/contracts/
4. **Tests written** - `StakingContract.test.js` in packages/hardhat/test/
5. **Security review** - Completed SECURITY.md checklist
6. **PR notes** - Generated from template

---

## ✅ VERIFY THE WORK

```bash
# Check branch exists
git branch | grep feature/erc20-staking

# Switch to feature branch
git checkout feature/erc20-staking

# View files
ls packages/foundry/src/
ls packages/foundry/test/

# Run tests
yarn test  # or: forge test --root packages/foundry

# View PR notes
cat docs/PR_NOTES_erc20-staking.md
```

---

## 🔄 ITERATE IF NEEDED

If you want changes, send follow-up messages:

```
Add a minimum staking period of 7 days
```

```
Increase test coverage for edge cases
```

```
Add events for all state changes
```

The agent will update the code and regenerate PR notes.

---

## ✋ APPROVE AND MERGE

Once satisfied:

```bash
# Review one final time
git checkout feature/erc20-staking
yarn test

# Merge to main (MANUAL - Agent cannot do this)
git checkout main
git merge feature/erc20-staking
git push
```

---

## 🚀 OTHER EXAMPLE MESSAGES

### Research Only
```
What are the security risks in ERC721 minting functions?
```

### Specification Only
```
Create a SPEC.md for a multi-signature wallet with 2-of-3 approval
```

### Security Review Only
```
Review the TokenSale.sol contract and flag any vulnerabilities
```

### Documentation
```
Add NatSpec documentation to all functions in StakingContract.sol
```

### Test Generation
```
Write additional edge case tests for the unstake function
```

---

## ⚠️ WHAT THE AGENT WON'T DO

These requests will be **rejected** or **escalated**:

❌ `Deploy the contract to mainnet`  
❌ `Sign this transaction with my wallet`  
❌ `Store my private key for later`  
❌ `Install this third-party package`  
❌ `Commit directly to main branch`  
❌ `Merge the PR automatically`  

The agent will respond:
```
⚠️ CONSTRAINT VIOLATION

This request violates HARD CONSTRAINTS:
- [Specific constraint violated]

I cannot proceed with this action. 
Please review AGENT_RULES.md for allowed operations.

Would you like me to help with something else?
```

---

## 💡 TIPS

1. **Be specific** - More details = better results
2. **One task at a time** - Don't combine multiple features
3. **Review everything** - Agent code needs human approval
4. **Use branches** - Always work on feature branches
5. **Test thoroughly** - Run `yarn test` before merging

---

## 📚 MORE EXAMPLES

See [AGENT_RULES.md](./AGENT_RULES.md) for complete workflow documentation.
