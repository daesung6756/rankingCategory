# Git 워크플로우 & 협업 가이드

## 1. Git 브랜치 전략 (Git Flow)

### 브랜치 구조

```
main (프로덕션)
  └── develop (개발)
       ├── feature/user-auth
       ├── feature/post-crud
       ├── feature/ranking-system
       └── hotfix/critical-bug
```

### 브랜치 타입

#### `main` 브랜치
- **용도**: 프로덕션 배포용
- **특징**: 
  - 항상 배포 가능한 상태 유지
  - 직접 커밋 금지
  - `develop` 또는 `hotfix`에서만 merge
- **보호 규칙**:
  - PR 필수
  - 최소 1명의 리뷰 승인
  - CI/CD 통과 필수

#### `develop` 브랜치
- **용도**: 개발 통합 브랜치
- **특징**:
  - 다음 릴리즈를 위한 개발 내용 통합
  - feature 브랜치들의 merge 대상
  - Staging 환경 배포

#### `feature/*` 브랜치
- **용도**: 새로운 기능 개발
- **명명 규칙**: `feature/기능명`
- **예시**:
  - `feature/user-authentication`
  - `feature/post-creation`
  - `feature/ranking-algorithm`
- **생명주기**:
  1. `develop`에서 분기
  2. 기능 개발
  3. `develop`으로 merge
  4. 브랜치 삭제

#### `hotfix/*` 브랜치
- **용도**: 긴급 버그 수정
- **명명 규칙**: `hotfix/버그명`
- **예시**: `hotfix/login-error`
- **생명주기**:
  1. `main`에서 분기
  2. 버그 수정
  3. `main`과 `develop` 양쪽에 merge

#### `release/*` 브랜치 (선택적)
- **용도**: 릴리즈 준비
- **명명 규칙**: `release/v1.0.0`
- **특징**:
  - 버그 픽스만 허용
  - 새 기능 추가 금지

---

## 2. 커밋 컨벤션

### Conventional Commits

#### 기본 형식
```
<type>(<scope>): <subject>

<body>

<footer>
```

#### Type 종류
```
feat:     새로운 기능 추가
fix:      버그 수정
docs:     문서 수정
style:    코드 포맷팅 (세미콜론 등)
refactor: 코드 리팩토링
test:     테스트 코드 추가/수정
chore:    빌드 업무, 패키지 매니저 수정
perf:     성능 개선
ci:       CI/CD 설정 변경
build:    빌드 시스템 변경
```

#### 커밋 메시지 예시

**기본 예시:**
```bash
feat(auth): implement user registration

- Add user registration form
- Implement email validation
- Add password strength checker

Closes #123
```

**간단한 예시:**
```bash
fix(post): resolve image upload error

Fixes #456
```

**Breaking Change:**
```bash
feat(api)!: change authentication endpoint

BREAKING CHANGE: The /api/login endpoint has been moved to /api/auth/login
```

### 커밋 작성 가이드라인

#### DO ✅
- 명확하고 간결한 제목 (50자 이내)
- 본문에 변경 이유와 방법 설명
- 이슈 번호 참조 (`Closes #123`, `Fixes #456`)
- 한 커밋에 하나의 논리적 변경사항

#### DON'T ❌
- `git commit -m "fix"`
- `git commit -m "update"`
- 여러 기능을 한 커밋에
- 애매한 메시지

---

## 3. Pull Request (PR) 가이드

### PR 생성 프로세스

#### 1. 브랜치 생성 및 개발
```bash
# develop에서 최신 코드 받기
git checkout develop
git pull origin develop

# 새 feature 브랜치 생성
git checkout -b feature/post-creation

# 개발 작업...
git add .
git commit -m "feat(post): implement post creation form"
git push origin feature/post-creation
```

#### 2. GitHub에서 PR 생성

**PR 제목 형식:**
```
[Type] Brief description
```

**예시:**
- `[Feature] Add post creation functionality`
- `[Fix] Resolve image upload bug`
- `[Refactor] Improve ranking algorithm`

**PR 템플릿:**
```markdown
## 📝 Description
<!-- 변경 사항에 대한 설명 -->

## 🎯 Related Issues
<!-- Closes #123, Fixes #456 -->

## ✨ Changes
<!-- 주요 변경 사항 리스트 -->
- [ ] Feature 1
- [ ] Feature 2

## 📸 Screenshots (if applicable)
<!-- UI 변경이 있는 경우 스크린샷 첨부 -->

## ✅ Checklist
- [ ] 코드 린트 통과
- [ ] 테스트 작성 완료
- [ ] 문서 업데이트
- [ ] 로컬에서 정상 동작 확인

## 🔍 Test Instructions
<!-- 리뷰어가 테스트할 수 있는 방법 -->

## 💭 Additional Notes
<!-- 기타 참고 사항 -->
```

#### 3. 코드 리뷰 대응
```bash
# 리뷰 피드백에 따른 수정
git add .
git commit -m "fix(post): apply review feedback"
git push origin feature/post-creation
```

#### 4. Merge 후 정리
```bash
# 로컬 브랜치 정리
git checkout develop
git pull origin develop
git branch -d feature/post-creation

# 원격 브랜치는 GitHub에서 자동 삭제 설정 권장
```

### PR 리뷰 가이드라인

#### 리뷰어 체크리스트
- [ ] 코드가 요구사항을 충족하는가?
- [ ] 코드가 읽기 쉽고 이해하기 쉬운가?
- [ ] 적절한 에러 핸들링이 있는가?
- [ ] 테스트가 충분한가?
- [ ] 성능 이슈가 없는가?
- [ ] 보안 취약점이 없는가?
- [ ] 문서가 업데이트 되었는가?

#### 리뷰 코멘트 예시

**승인:**
```
LGTM! 👍
코드가 깔끔하고 테스트도 잘 작성되었습니다.
```

**개선 요청:**
```
변수명을 좀 더 명확하게 바꾸면 좋을 것 같습니다.
`data` → `userData`

그리고 에러 핸들링을 추가해주세요:
\```typescript
try {
  // ...
} catch (error) {
  console.error('Error:', error)
  // 적절한 에러 처리
}
\```
```

---

## 4. 협업 워크플로우

### 일반적인 개발 흐름

```bash
# 1. 이슈 생성 (GitHub Issues)
# 2. 브랜치 생성
git checkout develop
git pull origin develop
git checkout -b feature/my-feature

# 3. 개발 및 커밋
git add .
git commit -m "feat: add new feature"

# 4. 정기적으로 develop 동기화
git fetch origin
git rebase origin/develop

# 5. Push 및 PR 생성
git push origin feature/my-feature

# 6. 코드 리뷰 및 수정
# 7. Merge
# 8. 브랜치 삭제
```

### 충돌 해결

#### 방법 1: Rebase (권장)
```bash
# develop의 최신 변경사항 가져오기
git fetch origin
git rebase origin/develop

# 충돌 발생 시
# 1. 충돌 파일 수정
# 2. git add <파일>
# 3. git rebase --continue

# 강제 push (주의!)
git push origin feature/my-feature --force-with-lease
```

#### 방법 2: Merge
```bash
git fetch origin
git merge origin/develop

# 충돌 해결 후
git add .
git commit -m "chore: resolve merge conflicts"
git push origin feature/my-feature
```

---

## 5. 유용한 Git 명령어

### 커밋 관리
```bash
# 마지막 커밋 메시지 수정
git commit --amend

# 커밋 합치기 (최근 3개)
git rebase -i HEAD~3

# 특정 커밋만 가져오기
git cherry-pick <commit-hash>

# 커밋 취소 (로컬)
git reset --soft HEAD~1  # 변경사항 유지
git reset --hard HEAD~1  # 변경사항 삭제

# 푸시 취소
git push origin feature/my-feature --force-with-lease
```

### 변경사항 확인
```bash
# 현재 변경사항 확인
git status

# 변경 내용 확인
git diff

# 특정 파일 변경 내용
git diff <파일명>

# 스테이징된 변경 내용
git diff --staged

# 커밋 히스토리
git log --oneline --graph --all
```

### Stash (임시 저장)
```bash
# 현재 작업 임시 저장
git stash

# 저장 목록 확인
git stash list

# 저장된 작업 복원
git stash pop

# 특정 stash 적용
git stash apply stash@{0}

# stash 삭제
git stash drop stash@{0}
```

### 브랜치 관리
```bash
# 브랜치 목록
git branch -a

# 원격 브랜치 동기화
git fetch --prune

# 로컬 브랜치 삭제
git branch -d feature/old-feature

# 원격 브랜치 삭제
git push origin --delete feature/old-feature

# 브랜치 이름 변경
git branch -m old-name new-name
```

---

## 6. GitHub 설정

### Repository 설정

#### Branch Protection Rules (main, develop)
```yaml
Settings → Branches → Add rule

Branch name pattern: main (또는 develop)

✓ Require pull request reviews before merging
  - Required approving reviews: 1
✓ Require status checks to pass before merging
  - Require branches to be up to date before merging
✓ Require linear history
✓ Include administrators
✓ Automatically delete head branches
```

#### GitHub Actions (CI/CD)
```yaml
# .github/workflows/ci.yml
name: CI

on:
  pull_request:
    branches: [develop, main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      - name: Install dependencies
        run: pnpm install
      - name: Lint
        run: pnpm lint
      - name: Type check
        run: pnpm type-check
      - name: Test
        run: pnpm test
```

### Issue Templates

#### Bug Report (.github/ISSUE_TEMPLATE/bug_report.md)
```markdown
---
name: Bug Report
about: 버그 리포트
---

## 🐛 Bug Description
<!-- 버그에 대한 명확한 설명 -->

## 📝 Steps to Reproduce
1. 
2. 
3. 

## ✅ Expected Behavior
<!-- 예상했던 동작 -->

## ❌ Actual Behavior
<!-- 실제 발생한 동작 -->

## 🖼️ Screenshots
<!-- 있다면 스크린샷 첨부 -->

## 🔧 Environment
- OS: 
- Browser: 
- Version: 
```

#### Feature Request
```markdown
---
name: Feature Request
about: 새로운 기능 제안
---

## 💡 Feature Description
<!-- 기능에 대한 설명 -->

## 🎯 Problem to Solve
<!-- 이 기능이 해결하는 문제 -->

## 💭 Proposed Solution
<!-- 제안하는 해결 방법 -->

## 📋 Additional Context
<!-- 기타 참고 사항 -->
```

---

## 7. 협업 Best Practices

### DO ✅
1. **자주 커밋하기**: 작은 단위로 자주 커밋
2. **의미있는 커밋 메시지**: 무엇을, 왜 변경했는지 명확히
3. **정기적으로 동기화**: develop과 주기적으로 동기화
4. **코드 리뷰 적극 참여**: 배우고 개선하는 기회
5. **테스트 작성**: PR 전 항상 테스트
6. **문서 업데이트**: 코드 변경 시 문서도 함께 업데이트

### DON'T ❌
1. **main에 직접 푸시**: 절대 금지
2. **큰 PR 만들기**: 리뷰하기 어려움 (500줄 이하 권장)
3. **WIP 커밋**: "wip", "temp" 같은 커밋 메시지
4. **강제 푸시 남용**: `--force-with-lease` 신중하게 사용
5. **리뷰 무시**: 리뷰 피드백은 반드시 반영 또는 토론

---

## 8. 트러블슈팅

### 문제: 실수로 main에 커밋했을 때
```bash
# 커밋을 새 브랜치로 이동
git branch feature/my-feature
git reset --hard origin/main
git checkout feature/my-feature
```

### 문제: 잘못된 파일을 커밋했을 때
```bash
# 파일 언스테이징
git reset HEAD <파일명>

# 또는 커밋 되돌리기
git reset --soft HEAD~1
```

### 문제: Merge conflict
```bash
# 1. 충돌 파일 확인
git status

# 2. 파일 열어서 수정
# <<<<<<< HEAD
# 현재 브랜치 내용
# =======
# 병합하려는 브랜치 내용
# >>>>>>> branch-name

# 3. 충돌 해결 후
git add <파일>
git commit
```

### 문제: 실수로 브랜치 삭제
```bash
# reflog에서 복구
git reflog
git checkout -b feature/recovered <commit-hash>
```

---

## 9. Git Hooks (with Husky)

### 설치
```bash
pnpm add -D husky lint-staged
pnpm exec husky install
```

### Pre-commit Hook
```bash
# .husky/pre-commit
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

pnpm lint-staged
```

### Commit-msg Hook
```bash
# .husky/commit-msg
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

# Conventional Commits 검증
npx --no -- commitlint --edit $1
```

### Commitlint 설정
```javascript
// commitlint.config.js
module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'feat',
        'fix',
        'docs',
        'style',
        'refactor',
        'test',
        'chore',
        'perf',
        'ci',
        'build'
      ]
    ]
  }
}
```

---

## 10. 참고 자료

### 공식 문서
- [Git Documentation](https://git-scm.com/doc)
- [GitHub Docs](https://docs.github.com)
- [Conventional Commits](https://www.conventionalcommits.org/)

### 유용한 도구
- **GitHub Desktop**: GUI Git 클라이언트
- **GitKraken**: 시각적 Git 관리
- **VS Code Git Extension**: 에디터 통합
- **GitHub CLI**: 커맨드라인 도구

### 추천 VS Code 확장
- GitLens
- Git Graph
- Conventional Commits
- GitHub Pull Requests
