# SECURITY CHECKLIST

## Solidity Smart Contract Security Review

This checklist must be completed for **every** smart contract before creating a PR.

---

## 🔴 CRITICAL VULNERABILITIES

### Reentrancy
- [ ] All external calls follow Checks-Effects-Interactions pattern
- [ ] State changes happen before external calls
- [ ] ReentrancyGuard used where appropriate
- [ ] No untrusted external calls in loops
- [ ] Callback functions properly secured

**Notes:**
```
[Document any reentrancy considerations]
```

---

### Access Control
- [ ] All privileged functions have proper access modifiers
- [ ] Owner/admin roles clearly defined
- [ ] Role changes emit events
- [ ] No functions accidentally left public
- [ ] Multi-sig or timelock for critical operations

**Notes:**
```
[Document access control design]
```

---

### Integer Overflow/Underflow
- [ ] Using Solidity 0.8.0+ (built-in overflow protection)
- [ ] OR using SafeMath for older versions
- [ ] Checked arithmetic for all math operations
- [ ] No unchecked blocks without justification

**Notes:**
```
[Document any unchecked blocks and why they're safe]
```

---

### Front-Running / MEV
- [ ] Commit-reveal scheme if needed
- [ ] Slippage protection implemented
- [ ] Deadline parameters for time-sensitive operations
- [ ] Price manipulation resistance
- [ ] No reliance on transaction ordering

**Notes:**
```
[Document MEV considerations]
```

---

## 🟠 HIGH SEVERITY

### External Calls
- [ ] All external calls have proper error handling
- [ ] Return values checked for all external calls
- [ ] Gas limits considered for external calls
- [ ] No delegatecall to untrusted contracts
- [ ] Proper handling of failed transfers

**Notes:**
```
[Document external dependencies]
```

---

### Input Validation
- [ ] All user inputs validated
- [ ] Address parameters checked for zero address
- [ ] Array lengths validated
- [ ] Numeric ranges validated
- [ ] String lengths limited

**Notes:**
```
[Document validation rules]
```

---

### Token Handling
- [ ] ERC20: approve/transferFrom race condition mitigated
- [ ] ERC20: transfer return values checked
- [ ] ERC721: safe transfer functions used
- [ ] No assumption about token decimals
- [ ] Fee-on-transfer tokens handled correctly

**Notes:**
```
[Document token interaction patterns]
```

---

### Upgradability
- [ ] Storage layout documented if upgradeable
- [ ] Initializer functions protected
- [ ] No constructor logic in upgradeable contracts
- [ ] Storage gaps included for future variables
- [ ] Upgrade authorization properly secured

**Notes:**
```
[Document upgrade strategy or mark N/A]
```

---

## 🟡 MEDIUM SEVERITY

### Gas Optimization & DoS
- [ ] No unbounded loops
- [ ] Gas limits considered for all operations
- [ ] No operations that can be griefed
- [ ] Withdrawal pattern for payments
- [ ] No reliance on block gas limit

**Notes:**
```
[Document gas considerations]
```

---

### Timestamp Dependence
- [ ] No critical logic depends on block.timestamp
- [ ] Timestamp tolerance acceptable (15-30 seconds)
- [ ] No use of block.number for time
- [ ] Miner manipulation considered

**Notes:**
```
[Document any timestamp usage]
```

---

### Randomness
- [ ] No use of blockhash for randomness
- [ ] No use of block.timestamp for randomness
- [ ] Chainlink VRF or similar if randomness needed
- [ ] Commit-reveal if applicable

**Notes:**
```
[Document randomness source or mark N/A]
```

---

### Oracle Dependence
- [ ] Oracle data validated
- [ ] Stale data checks implemented
- [ ] Multiple oracle sources if critical
- [ ] Fallback mechanism for oracle failure
- [ ] Price manipulation resistance

**Notes:**
```
[Document oracle usage or mark N/A]
```

---

## 🟢 BEST PRACTICES

### Code Quality
- [ ] Functions are small and focused
- [ ] Clear and consistent naming
- [ ] Comprehensive inline comments
- [ ] NatSpec documentation complete
- [ ] No dead code or unused variables

**Notes:**
```
[Document any code quality concerns]
```

---

### Events & Logging
- [ ] All state changes emit events
- [ ] Events include indexed parameters
- [ ] Event names follow conventions
- [ ] Sufficient data in events for off-chain tracking

**Notes:**
```
[List all events]
```

---

### Error Handling
- [ ] Custom errors used (Solidity 0.8.4+)
- [ ] Descriptive error messages
- [ ] Proper use of require/revert/assert
- [ ] No silent failures

**Notes:**
```
[Document error handling strategy]
```

---

### Testing
- [ ] Unit tests for all functions
- [ ] Edge cases tested
- [ ] Failure cases tested
- [ ] Integration tests written
- [ ] Gas benchmarks recorded

**Test Coverage:**
```
Lines: ___%
Branches: ___%
Functions: ___%
```

---

## 📋 ADDITIONAL CHECKS

### Dependencies
- [ ] All dependencies up to date
- [ ] No known vulnerabilities in dependencies
- [ ] Dependencies from trusted sources
- [ ] Minimal dependency footprint

**Dependencies:**
```
[List all external dependencies]
```

---

### Documentation
- [ ] README updated
- [ ] Function documentation complete
- [ ] Architecture diagrams if complex
- [ ] Deployment instructions clear

---

### Compliance
- [ ] License specified
- [ ] No regulatory concerns
- [ ] Privacy considerations addressed
- [ ] Terms of service compliance

---

## 🚨 KNOWN ISSUES

### Acknowledged Risks
*List any known issues that are accepted risks*

1. **Issue:** [Description]
   - **Severity:** High/Medium/Low
   - **Mitigation:** [How it's addressed]
   - **Accepted By:** [Name/Date]

---

## ✅ FINAL REVIEW

### Reviewer Checklist
- [ ] All critical items checked
- [ ] All high severity items checked
- [ ] All medium severity items checked
- [ ] Best practices followed
- [ ] Tests passing
- [ ] Documentation complete

### Sign-Off

**Reviewer Agent Completed:** _______________  
**Date:** _______________

**Human Reviewer Approved:** _______________  
**Date:** _______________

---

## 📚 REFERENCES

### Security Resources
- [Consensys Smart Contract Best Practices](https://consensys.github.io/smart-contract-best-practices/)
- [SWC Registry](https://swcregistry.io/)
- [Solidity Security Considerations](https://docs.soliditylang.org/en/latest/security-considerations.html)
- [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/)
- [Trail of Bits Building Secure Contracts](https://github.com/crytic/building-secure-contracts)

### Tools
- Slither (static analysis)
- Mythril (symbolic execution)
- Echidna (fuzzing)
- Foundry (testing)
- Hardhat (testing)

---

## 🔄 CHANGELOG

| Date | Contract | Reviewer | Issues Found | Status |
|------|----------|----------|--------------|--------|
| YYYY-MM-DD | ContractName | Agent/Human | X issues | Resolved |
