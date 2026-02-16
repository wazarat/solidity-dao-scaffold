# PR NOTES: [Feature Name]

**Branch:** `feature/[branch-name]`  
**Target:** `main`  
**Created:** `[YYYY-MM-DD]`  
**Author:** `[Agent/Human]`

---

## 📝 SUMMARY

### What Changed?
*Brief description of what this PR accomplishes*

### Why?
*Why was this change needed?*

### Related Issues
- Closes #[issue-number]
- Related to #[issue-number]

---

## 🎯 IMPLEMENTATION DETAILS

### Contracts Added/Modified

#### `[ContractName.sol]`
**Changes:**
- Added function `functionName()` for [purpose]
- Modified state variable `variableName` to [reason]
- Implemented event `EventName` to track [action]

**Key Design Decisions:**
- Decision 1: [Rationale]
- Decision 2: [Rationale]

---

### Tests Added

#### Unit Tests
- ✅ `test_functionName_success()` - Tests normal operation
- ✅ `test_functionName_revert()` - Tests failure cases
- ✅ `test_functionName_edge()` - Tests edge cases

#### Integration Tests
- ✅ `test_integration_scenario1()` - Tests [scenario]
- ✅ `test_integration_scenario2()` - Tests [scenario]

**Test Coverage:**
```
Lines: ___%
Branches: ___%
Functions: ___%
```

---

### Gas Benchmarks

| Function | Gas Used | Target | Status |
|----------|----------|--------|--------|
| functionName() | X gas | Y gas | ✅ Pass |
| otherFunction() | X gas | Y gas | ⚠️ Review |

---

## 🔒 SECURITY REVIEW

### SECURITY.md Checklist Status
- [x] Reentrancy: ✅ No issues
- [x] Access Control: ✅ Properly implemented
- [x] Integer Overflow: ✅ Using Solidity 0.8.x
- [x] External Calls: ✅ Properly handled
- [x] Input Validation: ✅ All inputs validated

### Vulnerabilities Found
*List any vulnerabilities discovered and how they were addressed*

1. **[Vulnerability Name]**
   - **Severity:** High/Medium/Low
   - **Location:** `Contract.sol:line-number`
   - **Issue:** [Description]
   - **Fix:** [How it was resolved]

### Security Considerations
*Any ongoing security considerations or accepted risks*

---

## 🧪 TEST RESULTS

### All Tests Passing
```bash
$ yarn test

  ContractName
    ✓ should do X (123ms)
    ✓ should revert when Y (45ms)
    ✓ should handle edge case Z (67ms)

  3 passing (235ms)
```

### Manual Testing
- [ ] Tested on local hardhat node
- [ ] Tested with frontend integration
- [ ] Tested edge cases manually

---

## 📚 DOCUMENTATION

### Files Updated
- [x] `README.md` - Added usage instructions
- [x] `SPEC.md` - Updated with final design
- [x] Contract NatSpec - Complete
- [x] Inline comments - Added where needed

### API Changes
*Document any breaking changes or new APIs*

**New Functions:**
```solidity
function newFunction(params) external returns (returnType);
```

**Modified Functions:**
```solidity
// OLD
function oldSignature(params) external;

// NEW
function newSignature(params, newParam) external;
```

---

## 🚀 DEPLOYMENT NOTES

### ⚠️ IMPORTANT: NO AUTO-DEPLOY
**This PR does NOT include deployment.**  
**Deployment requires separate human approval and execution.**

### When Ready to Deploy (Human Only):
1. Review all changes thoroughly
2. Run full test suite: `yarn test`
3. Run security checklist: Review `SECURITY.md`
4. Deploy to testnet first: `yarn deploy --network sepolia`
5. Verify contracts on Etherscan
6. Test on testnet thoroughly
7. Only then deploy to mainnet with multi-sig

### Deployment Checklist (For Human Use)
- [ ] All tests passing
- [ ] Security review complete
- [ ] Gas costs acceptable
- [ ] Testnet deployment successful
- [ ] Testnet testing complete
- [ ] Multi-sig signers ready
- [ ] Deployment script reviewed
- [ ] Backup plan in place

---

## 🔄 MIGRATION NOTES

### Breaking Changes
*List any breaking changes*

### Upgrade Path
*If this affects existing deployments*

---

## ✅ PR CHECKLIST

### Pre-Merge Requirements
- [ ] All tests passing
- [ ] Security checklist completed
- [ ] Code reviewed by human
- [ ] Documentation updated
- [ ] No merge conflicts
- [ ] Branch up to date with main
- [ ] Gas benchmarks acceptable
- [ ] No hardcoded secrets or keys

### HARD CONSTRAINTS VERIFIED
- [ ] ✅ No private keys or seed phrases
- [ ] ✅ No automatic deployment code
- [ ] ✅ No wallet automation
- [ ] ✅ No unauthorized shell commands
- [ ] ✅ All changes in project folder only
- [ ] ✅ No third-party skills installed
- [ ] ✅ Changes on feature branch (not main)

---

## 🤔 OPEN QUESTIONS

*Any unresolved questions or concerns*

1. Question 1?
2. Question 2?

---

## 📋 REVIEWER NOTES

### For Human Reviewer

**Focus Areas:**
- Pay special attention to [specific area]
- Review [specific function] carefully
- Verify [specific behavior]

**Testing Suggestions:**
- Try scenario X
- Test with edge case Y
- Verify behavior Z

---

## 🔗 REFERENCES

### Research Used
- ETHSkills: [Link to cached SKILL.md]
- Documentation: [Link]
- Similar implementations: [Link]

### Related PRs
- PR #X: [Description]

---

## 📸 SCREENSHOTS / DIAGRAMS

*If applicable, include diagrams or screenshots*

---

## 🎉 NEXT STEPS

After this PR is merged:

1. [ ] Update project documentation
2. [ ] Notify team of changes
3. [ ] Plan testnet deployment (separate task)
4. [ ] Create follow-up issues if needed

---

## 📝 AGENT SIGN-OFF

**Spec Agent:** ✅ Specification met  
**Research Agent:** ✅ Best practices followed  
**Builder Agent:** ✅ Implementation complete  
**Reviewer Agent:** ✅ Security review passed  

**Generated:** [YYYY-MM-DD HH:MM]  
**Ready for Human Review:** ✅ YES

---

## 👤 HUMAN REVIEW

**Reviewed By:** _______________  
**Date:** _______________  
**Status:** [ ] Approved [ ] Changes Requested [ ] Rejected  

**Comments:**
```
[Human reviewer comments]
```
