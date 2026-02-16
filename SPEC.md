# SPECIFICATION TEMPLATE

> **Instructions:** Copy this template to `specs/[feature-name].md` for each new feature.
> Fill in all sections before implementation begins.

---

## Feature Name

**Feature ID:** `[unique-identifier]`  
**Created:** `[YYYY-MM-DD]`  
**Status:** `[draft|approved|in-progress|completed]`  
**Branch:** `feature/[branch-name]`

---

## 1. OVERVIEW

### Problem Statement
*What problem does this feature solve?*

### Proposed Solution
*High-level description of the solution*

### Success Criteria
*How do we know this feature is complete and working?*

---

## 2. REQUIREMENTS

### Functional Requirements
- [ ] Requirement 1
- [ ] Requirement 2
- [ ] Requirement 3

### Non-Functional Requirements
- [ ] Performance requirements
- [ ] Gas optimization targets
- [ ] Compatibility requirements

### Out of Scope
*What this feature explicitly does NOT include*

---

## 3. TECHNICAL DESIGN

### Smart Contracts

#### Contract: `[ContractName]`

**Purpose:** *Brief description*

**State Variables:**
```solidity
// List key state variables
uint256 public variable1;
mapping(address => uint256) public variable2;
```

**Key Functions:**
```solidity
// List function signatures
function functionName(params) external returns (returnType);
```

**Events:**
```solidity
// List events
event EventName(indexed address user, uint256 amount);
```

**Modifiers:**
```solidity
// List custom modifiers
modifier onlyAuthorized() { ... }
```

### Dependencies
- External contracts: *List any external contract interactions*
- Libraries: *List any libraries used*
- Oracles: *List any oracle dependencies*

### Data Flow
*Describe how data flows through the system*

1. User calls function X
2. Contract validates input
3. Contract updates state
4. Contract emits event

---

## 4. SECURITY CONSIDERATIONS

### Threat Model
*What are the potential attack vectors?*

### Access Control
- Who can call which functions?
- What permissions are required?

### Known Risks
1. **Risk:** *Description*
   - **Severity:** High/Medium/Low
   - **Mitigation:** *How we address it*

### Audit Requirements
- [ ] Internal security review required
- [ ] External audit required
- [ ] Formal verification required

---

## 5. TEST PLAN

### Unit Tests
- [ ] Test case 1: *Description*
- [ ] Test case 2: *Description*
- [ ] Test case 3: *Description*

### Integration Tests
- [ ] Integration test 1: *Description*
- [ ] Integration test 2: *Description*

### Edge Cases
- [ ] Edge case 1: *Description*
- [ ] Edge case 2: *Description*

### Gas Benchmarks
- [ ] Function X: Target < Y gas
- [ ] Function Z: Target < W gas

---

## 6. ACCEPTANCE CRITERIA

### Must Have
- [ ] All unit tests pass
- [ ] All integration tests pass
- [ ] Security checklist completed
- [ ] Gas benchmarks met
- [ ] Code reviewed and approved

### Should Have
- [ ] Documentation complete
- [ ] UI integration tested
- [ ] Error messages user-friendly

### Nice to Have
- [ ] Gas optimizations explored
- [ ] Additional test coverage

---

## 7. IMPLEMENTATION CHECKLIST

### Pre-Implementation
- [ ] SPEC.md reviewed and approved
- [ ] Feature branch created
- [ ] Dependencies identified
- [ ] Test plan defined

### Implementation
- [ ] Contracts written
- [ ] Tests written
- [ ] Tests passing
- [ ] Gas benchmarks run

### Post-Implementation
- [ ] SECURITY.md checklist completed
- [ ] PR notes generated
- [ ] Documentation updated
- [ ] Ready for review

---

## 8. REFERENCES

### Research
- ETHSkills: *Links to relevant SKILL.md files*
- Documentation: *Links to relevant docs*
- Similar implementations: *Links to reference code*

### Related Issues
- Issue #X: *Description*
- PR #Y: *Description*

---

## 9. NOTES

### Open Questions
- Question 1?
- Question 2?

### Decisions Made
- **Decision:** *Description*
  - **Rationale:** *Why this decision was made*
  - **Date:** YYYY-MM-DD

### Future Considerations
- Enhancement 1
- Enhancement 2

---

## 10. CHANGELOG

| Date | Author | Change |
|------|--------|--------|
| YYYY-MM-DD | Agent/Human | Initial spec created |
| YYYY-MM-DD | Agent/Human | Updated requirements |

---

## APPROVAL

- [ ] **Spec Agent:** Specification complete
- [ ] **Research Agent:** Best practices reviewed
- [ ] **Human Reviewer:** Approved to proceed
- [ ] **Builder Agent:** Ready to implement

**Approved By:** _______________  
**Date:** _______________
