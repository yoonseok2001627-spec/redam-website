# Vercel 배포 가이드

Re:dam 웹사이트를 Vercel에 배포하는 방법을 안내합니다.

## 방법 1: Vercel 웹 인터페이스 사용 (추천)

시스템에 Git이 설치되어 있지 않으므로, Vercel 웹 인터페이스를 통한 배포를 추천합니다.

### 단계별 가이드

#### 1. GitHub 저장소 생성

1. [GitHub](https://github.com)에 로그인
2. 우측 상단 `+` → `New repository` 클릭
3. Repository 이름: `redam-website` (또는 원하는 이름)
4. `Public` 선택
5. `Create repository` 클릭

#### 2. 코드 업로드

GitHub Desktop 사용 또는 웹 인터페이스를 통해 코드 업로드:

**웹 인터페이스 사용:**
1. 생성된 저장소 페이지에서 `uploading an existing file` 클릭
2. `d:\리담` 폴더의 모든 파일을 드래그 앤 드롭
3. Commit message 입력: "Initial commit - Re:dam website"
4. `Commit changes` 클릭

**업로드할 파일:**
```
index.html
styles.css
script.js
package.json
README.md
images/
  ├── herbal-tea-set.png
  ├── ear-patches.png
  ├── wellness-routine.png
  └── mind-body-social.png
```

> **주의**: `pdf_content.txt`, `extract_pdf.py`, `pdf_content.json`, `INR_리담_*.pdf` 파일은 업로드하지 마세요.

#### 3. Vercel에 연결

1. [Vercel](https://vercel.com)에 로그인 (GitHub 계정으로 로그인 권장)
2. `Add New` → `Project` 클릭
3. `Import Git Repository` 섹션에서 방금 만든 저장소 선택
4. `Import` 클릭

#### 4. 프로젝트 설정

- **Framework Preset**: `Other` 선택
- **Build Command**: 비워두기 (정적 HTML이므로 빌드 불필요)
- **Output Directory**: `.` (현재 디렉토리)
- **Install Command**: 비워두기

#### 5. 배포

`Deploy` 버튼 클릭!

배포가 완료되면 Vercel이 자동으로 URL을 생성합니다:
- `https://your-project-name.vercel.app`

---

## 방법 2: Vercel CLI 사용 (Git 필요)

Git과 Node.js가 설치되어 있다면 CLI를 사용할 수 있습니다.

### 1. Git 저장소 초기화

```powershell
cd d:\리담
git init
git add .
git commit -m "Initial commit"
```

### 2. Vercel CLI 설치

```powershell
npm install -g vercel
```

### 3. 배포

```powershell
vercel
```

첫 배포시 로그인이 필요하며, 몇 가지 질문에 답변하면 자동으로 배포됩니다.

---

## 방법 3: Git Desktop 사용 (권장 - 간편)

1. **Git 설치**
   - [Git for Windows](https://git-scm.com/download/win) 다운로드 및 설치

2. **GitHub Desktop 설치** (선택사항, 더 쉬움)
   - [GitHub Desktop](https://desktop.github.com/) 다운로드 및 설치

3. **GitHub Desktop으로 저장소 생성**
   - `File` → `New repository`
   - Name: `redam-website`
   - Local path: `d:\리담`
   - `Create repository` 클릭

4. **변경사항 커밋**
   - 좌측 하단에 커밋 메시지 입력
   - `Commit to main` 클릭

5. **GitHub에 푸시**
   - 상단 `Publish repository` 클릭
   - Public으로 설정
   - `Publish repository` 확인

6. **Vercel 연결** (위의 방법 1의 3-5단계 참조)

---

## 배포 후 확인사항

✅ 모든 이미지가 정상적으로 로딩되는지 확인  
✅ 스크롤 애니메이션이 작동하는지 확인  
✅ 모바일 반응형이 정상적으로 작동하는지 확인  
✅ 네비게이션 링크가 정상적으로 작동하는지 확인  

---

## 자주 묻는 질문

**Q: 배포 후 이미지가 안 보여요**  
A: 이미지 파일 경로를 확인하세요. `images/` 폴더가 GitHub에 정상적으로 업로드되었는지 확인하세요.

**Q: 도메인을 변경하고 싶어요**  
A: Vercel 대시보드 → 프로젝트 → Settings → Domains에서 커스텀 도메인을 추가할 수 있습니다.

**Q: 코드를 수정했는데 반영이 안돼요**  
A: GitHub에 변경사항을 푸시하면 Vercel이 자동으로 재배포합니다.

---

## 현재 상황

- ❌ Git 미설치
- ❌ Vercel CLI 미설치  
- ❌ npm 실행 권한 문제

**추천 방법**: GitHub Desktop 설치 후 방법 3 사용 또는 GitHub 웹 인터페이스로 파일 업로드 후 방법 1 사용

---

## 도움이 필요하신가요?

배포 과정에서 문제가 발생하면 알려주세요!
