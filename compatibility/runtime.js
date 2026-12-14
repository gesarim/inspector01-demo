const form = document.querySelector("#registrationForm");
const authHeader = document.querySelector("#authHeader");
const authStepper = document.querySelector("#authStepper");
const steps = Array.from(document.querySelectorAll("[data-step]"));
const dots = Array.from(document.querySelectorAll("[data-step-dot]"));
const successState = document.querySelector("#successState");
const dashboardScreen = document.querySelector("#dashboardScreen");
const summaryScreen = document.querySelector("#summaryScreen");
const menuScreen = document.querySelector("#menuScreen");
const accountScreen = document.querySelector("#accountScreen");
const objectsScreen = document.querySelector("#objectsScreen");
const objectSummaryScreen = document.querySelector("#objectSummaryScreen");
const extinguisherDetailScreen = document.querySelector("#extinguisherDetailScreen");
const extinguisherDetailTitle = document.querySelector("#extinguisherDetailTitle");
const extinguisherDetailContent = document.querySelector("[data-extinguisher-detail-content]");
const extinguisherDetailBackButton = document.querySelector("#extinguisherDetailBackButton");
const extinguisherDetailMenuButton = document.querySelector("#extinguisherDetailMenuButton");
const downloadExtinguisherHistoryPdfButton = document.querySelector("#downloadExtinguisherHistoryPdfButton");
const objectEditPanel = document.querySelector("#objectEditPanel");
const checkDetailScreen = document.querySelector("#checkDetailScreen");
const checkDetailTitle = document.querySelector("#checkDetailTitle");
const checkDetailList = document.querySelector("#checkDetailList");
const downloadReportExcelButton = document.querySelector("#downloadReportExcelButton");
const downloadReportPdfButton = document.querySelector("#downloadReportPdfButton");
const addExtinguisherScreen = document.querySelector("#addExtinguisherScreen");
const addIssueScreen = document.querySelector("#addIssueScreen");
const contractorObjectSelectScreen = document.querySelector("#contractorObjectSelectScreen");
const contractorEmployeeSelectScreen = document.querySelector("#contractorEmployeeSelectScreen");
const contractorInspectionScreen = document.querySelector("#contractorInspectionScreen");
const contractorInspectionTitle = document.querySelector("#contractorInspectionTitle");
const objectFlow = document.querySelector("#objectFlow");
const objectSteps = Array.from(document.querySelectorAll("[data-object-step]"));
const objectStepLabel = document.querySelector("#objectStepLabel");
const restartButton = document.querySelector("#restartButton");
const authChooseLogin = document.querySelector("#authChooseLogin");
const authChooseRegistration = document.querySelector("#authChooseRegistration");
const menuButton = document.querySelector("#menuButton");
const accountMenuButton = document.querySelector("#accountMenuButton");
const objectMenuButton = document.querySelector("#objectMenuButton");
const objectsMenuButton = document.querySelector("#objectsMenuButton");
const summaryMenuButton = document.querySelector("#summaryMenuButton");
const checkMenuButton = document.querySelector("#checkMenuButton");
const summaryOverviewMenuButton = document.querySelector("#summaryOverviewMenuButton");
const extinguisherMenuButton = document.querySelector("#extinguisherMenuButton");
const issueMenuButton = document.querySelector("#issueMenuButton");
const contractorObjectSelectMenuButton = document.querySelector("#contractorObjectSelectMenuButton");
const contractorEmployeeSelectMenuButton = document.querySelector("#contractorEmployeeSelectMenuButton");
const contractorInspectionMenuButton = document.querySelector("#contractorInspectionMenuButton");
const summaryBackButton = document.querySelector("#summaryBackButton");
const summaryOverviewBackButton = document.querySelector("#summaryOverviewBackButton");
const accountBackButton = document.querySelector("#accountBackButton");
const objectsBackButton = document.querySelector("#objectsBackButton");
const checkBackButton = document.querySelector("#checkBackButton");
const extinguisherBackButton = document.querySelector("#extinguisherBackButton");
const issueBackButton = document.querySelector("#issueBackButton");
const contractorObjectSelectBackButton = document.querySelector("#contractorObjectSelectBackButton");
const contractorEmployeeSelectBackButton = document.querySelector("#contractorEmployeeSelectBackButton");
const contractorInspectionBackButton = document.querySelector("#contractorInspectionBackButton");
const menuBackButton = document.querySelector("#menuBackButton");
const closeMenuButton = document.querySelector("#closeMenuButton");
const logoutButton = document.querySelector("#logoutButton");
const addObjectButton = document.querySelector("#addObjectButton");
const startInspectionButton = document.querySelector("#startInspectionButton");
const dashboardObjectsHeadingButton = document.querySelector("#dashboardObjectsHeadingButton");
const dashboardChecksHeadingButton = document.querySelector("#dashboardChecksHeadingButton");
const addObjectFromObjectsButton = document.querySelector("#addObjectFromObjectsButton");
const saveObjectButton = document.querySelector("#saveObjectButton");
const requestInspectionButton = document.querySelector("#requestInspectionButton");
const addExtinguisherButton = document.querySelector("#addExtinguisherButton");
const saveExtinguisherButton = document.querySelector("#saveExtinguisherButton");
const addIssueButton = document.querySelector("#addIssueButton");
const saveIssueButton = document.querySelector("#saveIssueButton");
const editObjectButton = document.querySelector("#editObjectButton");
const downloadObjectExcelButton = document.querySelector("#downloadObjectExcelButton");
const downloadObjectPdfButton = document.querySelector("#downloadObjectPdfButton");
const addContractorExtinguisherButton = document.querySelector("#addContractorExtinguisherButton");
const finishContractorInspectionButton = document.querySelector("#finishContractorInspectionButton");
const continueInspectionEmployeeButton = document.querySelector("#continueInspectionEmployeeButton");
const snackbar = document.querySelector("#snackbar");
const inspectionModal = document.querySelector("#inspectionModal");
const inspectionModalTitle = document.querySelector("#inspectionModalTitle");
const inspectionModalText = document.querySelector("#inspectionModalText");
const inspectionModalClose = document.querySelector("#inspectionModalClose");
const decommissionModal = document.querySelector("#decommissionModal");
const decommissionCancelButton = document.querySelector("#decommissionCancelButton");
const decommissionConfirmButton = document.querySelector("#decommissionConfirmButton");
const deleteObjectModal = document.querySelector("#deleteObjectModal");
const deleteObjectModalText = document.querySelector("#deleteObjectModalText");
const deleteObjectCancelButton = document.querySelector("#deleteObjectCancelButton");
const deleteObjectConfirmButton = document.querySelector("#deleteObjectConfirmButton");
let photoUpload = document.querySelector("#photoUpload");
let uploadPhotoButton = document.querySelector("#uploadPhotoButton");
const addExtinguisherFormFields = document.querySelector("#addExtinguisherFormFields");
const newExtinguisherNumber = document.querySelector("#newExtinguisherNumber");
const issuePhotoUpload = document.querySelector("#issuePhotoUpload");
const uploadIssuePhotoButton = document.querySelector("#uploadIssuePhotoButton");
const roomsList = document.querySelector("#roomsList");
const inspectionList = document.querySelector("#inspectionList");
const accountDocuments = document.querySelector(".account-documents");
const employeeList = document.querySelector("#employeeList");
const employeeSection = employeeList.closest(".account-section");
const employeeForm = document.querySelector("#employeeForm");
const employeeName = document.querySelector("#employeeName");
const employeeEmail = document.querySelector("#employeeEmail");
const showEmployeeFormButton = document.querySelector("#showEmployeeFormButton");
const saveEmployeeButton = document.querySelector("#saveEmployeeButton");
const cancelEmployeeButton = document.querySelector("#cancelEmployeeButton");
const pageTitle = document.querySelector("#page-title");
const subtitle = document.querySelector(".subtitle");
const stepOneTitle = document.querySelector("#step-1-title");
const stepTwoTitle = document.querySelector("#step-2-title");
const stepTwoHelper = document.querySelector("#stepTwoHelper");
const emailStepButton = document.querySelector("#emailStepButton");
const successTitle = document.querySelector("#successTitle");
const successText = document.querySelector("#successText");
const codeInputs = Array.from(document.querySelectorAll(".code-input"));
const codeGrid = document.querySelector(".code-grid");
const codeError = document.querySelector("#codeError");
const resendCodeButton = document.querySelector("#resendCodeButton");
const accountTypeInputs = Array.from(document.querySelectorAll("input[name='accountType']"));
const roleCards = Array.from(document.querySelectorAll(".role-card"));
const demoEnterButton = document.querySelector("[data-demo-enter]");
const organizationOnlyFields = Array.from(document.querySelectorAll(".organization-only"));
const registrationOnlyFields = Array.from(document.querySelectorAll(".registration-only"));
const organizationDashboard = document.querySelector("[data-organization-dashboard]");
const contractorDashboard = document.querySelector("[data-contractor-dashboard]");
const organizationDashboardAction = document.querySelector("[data-organization-dashboard-action]");
const contractorDashboardAction = document.querySelector("[data-contractor-dashboard-action]");
const organizationLogo = document.querySelector("[data-organization-logo]");
const dashboardTitleLabel = document.querySelector("[data-dashboard-title-label]");
const organizationObjects = document.querySelector("[data-organization-objects]");
const contractorObjects = document.querySelector("[data-contractor-objects]");
const contractorObjectSelectList = contractorObjectSelectScreen.querySelector(".contractor-objects-list");
const organizationObjectsAction = document.querySelector("[data-organization-objects-action]");
const accountLinkTitle = document.querySelector("[data-account-link-title]");
const accountLinkButton = document.querySelector("[data-account-link-button]");
const menuSummaryButton = document.querySelector("[data-menu-summary]");
const menuObjectsButton = document.querySelector("[data-menu-objects]");
const accountDocumentsSection = document.querySelector("[data-account-documents-section]");
const clientList = document.querySelector("#clientList");
const clientForm = document.querySelector("#clientForm");
const clientName = document.querySelector("#clientName");
const contractorPlanList = document.querySelector("#contractorPlanList");
const addContractorPlanButton = document.querySelector("#addContractorPlanButton");
const saveClientButton = document.querySelector("#saveClientButton");
const cancelClientButton = document.querySelector("#cancelClientButton");
const companyInput = document.querySelector("#company");
const companyLabel = document.querySelector("label[for='company']");
const inspectionEmployeeSelect = document.querySelector("#inspectionEmployeeSelect");
const inspectionTypeSelect = document.querySelector("#inspectionTypeSelect");

const API_BASE = window.FireAPI.base;
const useMockFlow = false;
const useDemoAccess = document.querySelector('meta[name="fire-demo-enabled"]')?.content === '1';
const SHARED_DEMO_VISITOR_ID = "shared-test-object-contractor-20260618";
const INSPECTION_WORK_TYPES = [
  "Технический осмотр снаружи",
  "Технический осмотр внутри",
  "Проверка качества ОТВ",
  "Контроль веса ОТВ (взвешивание для ОУ)",
  "Перезарядка",
  "Проверка работоспособности",
  "Гидравлическое/пневматическое испытание",
];
let currentStep = 1;
let currentObjectStep = 1;
let roomCount = 0;
let authMode = useDemoAccess ? "registration" : "choice";
let menuReturnView = "dashboard";
let snackbarTimer;
let summaryReturnTab = "structure";
let checkDetailReturnView = "objectSummary";
let addExtinguisherReturnTarget = "summary";
let inspectionEmployeeNextTarget = "objectSelect";
let employeeCount = 0;
let clientCount = 0;
let accountDocumentReplaceCount = 0;
let pendingDecommissionButton = null;
let contractorExtinguisherCount = 0;
let isStartingDemo = false;
const appState = {
  currentUser: null,
  currentObjectId: null,
  dashboard: { objects: [], checks: [], upcoming: [] },
  summary: { metrics: {}, issues: [] },
  account: { organization: null, members: [], documents: [] },
  objects: [],
  currentObject: null,
  currentInspection: null,
  currentExtinguisher: null,
  contractor: {
    dashboard: { metrics: {}, objects: [], upcoming: [] },
    account: { contractor: null, clients: [] },
    objects: [],
    currentObjectId: null,
    currentObject: null,
    inspectionDrafts: {},
  },
};
let objectEditRoomCounter = 0;

function getTotalSteps() {
  return 3;
}

function getVisibleStep(step) {
  return step;
}

function showStep(step) {
  currentStep = step;
  if (authMode === "login") subtitle.textContent = step === 1
    ? "Выберите, в каком качестве хотите войти." : "Введите почту и пароль.";
  authHeader.classList.remove("is-hidden");
  authStepper.classList.toggle("is-hidden", useDemoAccess || authMode === "choice" || authMode === "login");
  form.classList.remove("is-hidden");
  successState.classList.remove("is-active");
  dashboardScreen.classList.remove("is-active");
  summaryScreen.classList.remove("is-active");
  menuScreen.classList.remove("is-active");
  accountScreen.classList.remove("is-active");
  objectsScreen.classList.remove("is-active");
  objectSummaryScreen.classList.remove("is-active");
  extinguisherDetailScreen.classList.remove("is-active");
  checkDetailScreen.classList.remove("is-active");
  addExtinguisherScreen.classList.remove("is-active");
  addIssueScreen.classList.remove("is-active");
  contractorObjectSelectScreen.classList.remove("is-active");
  contractorEmployeeSelectScreen.classList.remove("is-active");
  contractorInspectionScreen.classList.remove("is-active");
  objectFlow.classList.remove("is-active");
  const visibleStep = getVisibleStep(step);

  steps.forEach((section) => {
    section.classList.toggle("is-active", Number(section.dataset.step) === step);
  });

  dots.forEach((dot) => {
    dot.classList.toggle("is-active", Number(dot.dataset.stepDot) <= visibleStep);
  });

  if (document.body.classList.contains("demo-theme")) {
    window.scrollTo(0, 0);
  }
}

function getAccountType() {
  return accountTypeInputs.find((input) => input.checked)?.value || "organization";
}

function getDemoVisitorId() {
  const storageKey = "fireDemoVisitorId";

  try {
    window.localStorage.setItem(storageKey, SHARED_DEMO_VISITOR_ID);
  } catch (error) {
    // Демо-сценарий остается общим и без localStorage.
  }

  return SHARED_DEMO_VISITOR_ID;
}

async function startDemoAccess(role = getAccountType()) {
  if (role === "inspector") {
    location.assign(new URL("inspector", document.baseURI).href);
    return;
  }
  if (!useDemoAccess || isStartingDemo) {
    return;
  }

  isStartingDemo = true;
  setAccountType(role);

  if (demoEnterButton) {
    demoEnterButton.disabled = true;
    demoEnterButton.textContent = "Открываем кабинет...";
  }

  try {
    const data = await apiRequest("/auth/demo-login.php", {
      method: "POST",
      body: JSON.stringify({
        role,
        visitorId: getDemoVisitorId(),
      }),
    });

    appState.currentUser = data.user || null;

    if (appState.currentUser?.role) {
      setAccountType(appState.currentUser.role);
    }

    showDashboard();
  } catch (error) {
    showSnackbar(error.message);
  } finally {
    isStartingDemo = false;

    if (demoEnterButton) {
      demoEnterButton.disabled = false;
      demoEnterButton.textContent = "Открыть выбранный кабинет";
    }
  }
}

function syncDashboardMode() {
  const isContractor = getAccountType() === "contractor";

  dashboardScreen.closest(".phone-frame").dataset.workspaceRole = isContractor ? "contractor" : "organization";
  dashboardScreen.classList.toggle("is-contractor", isContractor);
  organizationDashboard.classList.toggle("is-hidden", isContractor);
  organizationDashboardAction.classList.toggle("is-hidden", isContractor);
  organizationLogo.classList.remove("is-hidden");
  contractorDashboard.classList.toggle("is-hidden", !isContractor);
  contractorDashboardAction.classList.toggle("is-hidden", !isContractor);
  dashboardTitleLabel.classList.remove("is-hidden");
  menuSummaryButton.classList.toggle("is-hidden", isContractor);
  menuObjectsButton.classList.toggle("is-hidden", isContractor);
}

function syncObjectsMode() {
  const isContractor = getAccountType() === "contractor";

  organizationObjects.classList.toggle("is-hidden", isContractor);
  organizationObjectsAction.classList.toggle("is-hidden", isContractor);
  contractorObjects.classList.toggle("is-hidden", !isContractor);
}

function syncAccountMode() {
  const isContractor = getAccountType() === "contractor";
  const isEmployee = appState.currentUser?.accountKind === 'employee';

  accountLinkTitle.textContent = isEmployee ? 'Организации по назначенным объектам' : isContractor ? "Клиенты" : "Подрядчики";
  accountLinkButton.textContent = isContractor ? "Добавить клиента" : "Пригласить подрядчика";
  accountDocumentsSection.classList.remove("is-hidden");
  clientList.classList.toggle("is-hidden", !isContractor);
  employeeSection.classList.add("is-hidden");
  accountScreen.querySelector('[data-contractor-team-section]')?.classList.toggle('is-hidden', !isContractor || isEmployee);
  accountScreen.querySelector('[data-contractor-invitations-section]')?.classList.toggle('is-hidden', !isContractor || isEmployee);
  accountScreen.querySelector('[data-partner-documents-section]')?.classList.toggle('is-hidden', !isContractor || isEmployee);
  accountScreen.querySelector('[data-organization-team]')?.classList.toggle('is-hidden', isContractor);
  clientForm.classList.add("is-hidden");
  accountLinkButton.classList.toggle("is-hidden", isContractor);
}

function syncFormMode() {
  const isLogin = authMode === "login";
  const isChoice = authMode === "choice";
  const isOrganization = getAccountType() === "organization";
  const totalSteps = getTotalSteps();

  pageTitle.textContent = useDemoAccess ? "Демо-доступ" : isChoice ? "Вход или регистрация" : isLogin ? "Вход" : "Регистрация";
  subtitle.textContent = useDemoAccess
    ? "Выберите кабинет, чтобы сразу перейти к работе."
    : isChoice ? "Работа с объектами и огнетушителями."
    : isLogin
    ? "Выберите, в каком качестве хотите войти."
    : "Создайте профиль для работы с проверками и обслуживанием.";
  stepOneTitle.textContent = useDemoAccess ? "Выберите кабинет" : isLogin ? "Выберите роль для входа" : "Выберите роль для регистрации";
  stepTwoTitle.textContent = isLogin ? (isOrganization ? "Вход для организации" : "Вход для подрядчика") : "Подтвердите почту";
  stepTwoHelper.textContent = isLogin ? "" : "На этот адрес придёт код подтверждения.";
  emailStepButton.textContent = isLogin ? "Войти" : "Получить код";
  document.querySelector('#loginPasswordField').classList.toggle('is-hidden', !isLogin);
  document.querySelector('#loginPassword').required = isLogin;
  authStepper.classList.toggle("is-hidden", useDemoAccess || isChoice || isLogin);
  document.querySelector('[data-inspector-role]')?.classList.toggle('is-hidden', !useDemoAccess);
  document.querySelector('[data-demo-employee-login]')?.classList.toggle('is-hidden', !useDemoAccess);
  document.querySelector('#authRoleBack')?.classList.toggle('is-hidden', useDemoAccess);
  if (getAccountType() === 'inspector' && !useDemoAccess) {
    accountTypeInputs.find(input => input.value === 'organization').checked = true;
  }
  steps[1].querySelector('[data-next]').textContent = useDemoAccess ? 'Открыть кабинет' : 'Продолжить';

  organizationOnlyFields.forEach((element) => {
    element.classList.toggle("is-hidden", isLogin);
    element.querySelectorAll("input, select").forEach((input) => {
      input.required = !useDemoAccess && !useMockFlow && !isLogin;
    });
  });

  if (companyLabel && companyInput) {
    companyLabel.textContent = isOrganization ? "Название компании" : "Название подрядной организации";
    companyInput.placeholder = isOrganization ? "ООО «Пожарный контроль»" : "ООО «Подрядчик»";
    companyInput.autocomplete = isOrganization ? "organization" : "organization";
  }

  registrationOnlyFields.forEach((element) => {
    element.classList.toggle("is-hidden", isLogin);
    element.querySelectorAll("input, select").forEach((input) => {
      input.required = !useDemoAccess && !useMockFlow && !isLogin;
    });
  });

  document.querySelector("#email").required = !useDemoAccess && !useMockFlow;

  dots.forEach((dot, index) => {
    dot.classList.toggle("is-hidden", index >= totalSteps);
  });

  const stepCounts = Array.from(document.querySelectorAll(".step-count"));
  stepCounts.forEach(label => label.classList.toggle('is-hidden', isLogin));
  stepCounts[0].textContent = useDemoAccess ? "Демо" : `Шаг 1 из ${totalSteps}`;
  stepCounts[1].textContent = `Шаг 2 из ${totalSteps}`;
  stepCounts[2].textContent = `Шаг ${totalSteps} из ${totalSteps}`;
}

function validateStepTwo() {
  const visibleInputs = steps[2].querySelectorAll("input[required]");
  return Array.from(visibleInputs).every((input) => input.reportValidity());
}

async function apiRequest(path, options = {}) { return window.FireAPI.request(path, options); }

const MAX_UPLOAD_SIZE = 10 * 1024 * 1024;
const PHOTO_ACCEPT = "image/jpeg,image/png,image/webp";
const DOCUMENT_ACCEPT = ".pdf,.doc,.docx,.xls,.xlsx";

function getFileUrl(fileId, download = false) {
  return `${API_BASE}/files.php?id=${encodeURIComponent(fileId)}${download ? "&download=1" : ""}`;
}

function validateLocalFile(file, kind) {
  if (!file) {
    throw new Error("Выберите файл");
  }

  if (file.size > MAX_UPLOAD_SIZE) {
    throw new Error("Размер файла должен быть не больше 10 МБ");
  }

  const extension = file.name.split(".").pop()?.toLowerCase() || "";
  const allowed = kind === "photo"
    ? ["jpg", "jpeg", "png", "webp"]
    : ["pdf", "doc", "docx", "xls", "xlsx"];

  if (!allowed.includes(extension)) {
    throw new Error(kind === "photo"
      ? "Допустимы изображения JPG, PNG и WEBP"
      : "Допустимы документы PDF, DOC, DOCX, XLS и XLSX");
  }

  return file;
}

async function uploadRealFile(file, { kind = "document", objectId = 0, displayName = "" } = {}) {
  validateLocalFile(file, kind);
  const formData = new FormData();
  formData.append("file", file);
  formData.append("kind", kind);

  if (objectId) {
    formData.append("objectId", String(objectId));
  }

  if (displayName) {
    formData.append("displayName", displayName);
  }

  const response = await window.FireAPI.fetch(`${API_BASE}/files.php`, {
    method: "POST",
    credentials: "include",
    body: formData,
  });
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || "Не удалось загрузить файл");
  }

  return data;
}

const authPost = (path, body) => apiRequest(path, { method: 'POST', body: JSON.stringify(body) });
const authEmail = () => document.querySelector('#email').value.trim();
const passwordDialog = document.querySelector('#passwordDialog');
const linkDialog = document.querySelector('#passwordLinkDialog');
const passwordForm = document.querySelector('#passwordForm');
const linkForm = document.querySelector('#passwordLinkForm');
const passwordField = document.querySelector('#newPassword');
const passwordConfirmation = document.querySelector('#repeatPassword');
const strength = document.querySelector('#passwordStrength');
const profile = document.querySelector('#registrationProfile');
const freshReset = document.querySelector('#requestFreshReset');
let resetToken = '';

function readPasswordResetLink() {
  const match = location.hash.match(/^#password-reset=([a-f0-9]{64})$/);
  if (!match || useDemoAccess) return;
  resetToken = match[1];
  history.replaceState(null, '', location.pathname + location.search);
  if (linkDialog.open) linkDialog.close();
  if (passwordDialog.open) passwordDialog.close();
  openPasswordForm();
}

function feedback(target, message) {
  target.querySelector('[data-auth-feedback]').textContent = message;
}

function cooldown(button, label, seconds = 60) {
  const end = Date.now() + seconds * 1000;
  let timer;
  function tick() {
    const remaining = Math.max(0, Math.ceil((end - Date.now()) / 1000));
    button.disabled = remaining > 0;
    button.textContent = remaining ? `Отправить повторно через ${remaining} с` : label;
    if (!remaining) clearInterval(timer);
  }
  timer = setInterval(tick, 1000);
  tick();
}

function openPasswordForm() {
  passwordForm.reset();
  feedback(passwordForm, '');
  strength.textContent = 'Минимум 8 символов';
  profile.classList.toggle('is-hidden', Boolean(resetToken));
  profile.querySelectorAll('input').forEach(input => { input.disabled = Boolean(resetToken); });
  freshReset.classList.toggle('is-hidden', !resetToken);
  document.querySelector('#passwordDialogTitle').textContent = resetToken ? 'Задайте новый пароль' : 'Создайте пароль';
  passwordDialog.showModal();
}

function openPasswordLink(email = '', fromAccount = false) {
  linkForm.elements.email.value = email;
  linkForm.elements.email.readOnly = fromAccount;
  document.querySelector('#passwordLinkTitle').textContent = fromAccount ? 'Смена пароля' : 'Восстановление пароля';
  feedback(linkForm, '');
  linkDialog.showModal();
}

document.querySelectorAll('[data-password-cancel]').forEach(button => {
  button.addEventListener('click', () => button.closest('dialog').close());
});
document.querySelector('#forgotPassword').addEventListener('click', () => openPasswordLink(authEmail()));
document.querySelector('#changePassword').addEventListener('click', () => openPasswordLink(appState.currentUser?.email, true));
freshReset.addEventListener('click', () => {
  passwordDialog.close();
  openPasswordLink();
});

passwordField.addEventListener('input', () => {
  const value = passwordField.value;
  const length = Array.from(value).length;
  const variety = [/\p{Ll}/u, /\p{Lu}/u, /\p{N}/u, /[^\p{L}\p{N}]/u].filter(rule => rule.test(value)).length;
  const label = length >= 14 && variety >= 2 ? 'высокая' : length >= 10 && variety >= 2 ? 'средняя' : 'низкая';
  strength.textContent = length < 8 ? 'Минимум 8 символов' : `Надёжность: ${label}`;
});

passwordForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (Array.from(passwordField.value).length < 8) return feedback(passwordForm, 'Введите минимум 8 символов.');
  if (passwordField.value !== passwordConfirmation.value) return feedback(passwordForm, 'Пароли не совпадают.');
  const button = event.submitter || passwordForm.querySelector('button[type="submit"]');
  button.disabled = true;
  feedback(passwordForm, '');
  try {
    const payload = Object.fromEntries(new FormData(passwordForm));
    if (resetToken) {
      await authPost('/auth/password/reset', { ...payload, token: resetToken });
      resetToken = '';
      passwordDialog.close();
      appState.currentUser = null;
      chooseAuthMode('login');
      showSnackbar('Пароль сохранён. Войдите с новым паролем.');
    } else {
      await authPost('/auth/registration', payload);
      passwordDialog.close();
      await restoreSession();
    }
  } catch (error) {
    feedback(passwordForm, error.message);
  } finally {
    button.disabled = false;
  }
});

linkForm.addEventListener('submit', async event => {
  event.preventDefault();
  const button = linkForm.querySelector('button[type="submit"]');
  button.disabled = true;
  feedback(linkForm, '');
  try {
    await authPost('/auth/password/request', { email: linkForm.elements.email.value.trim() });
    feedback(linkForm, 'Письмо со ссылкой отправлено. Если его нет во входящих, проверьте папку «Спам».');
    cooldown(button, 'Отправить ссылку повторно');
  } catch (error) {
    feedback(linkForm, error.message);
    button.disabled = false;
  }
});

const settingsDialog = document.querySelector('#accountSettingsDialog');
const settingsForm = document.querySelector('#accountSettingsForm');
let settingsMode = '';

function renderProfileSettings() {
  const user = appState.currentUser;
  const enabled = !useDemoAccess && Boolean(user?.email) && user.accountKind !== 'employee';
  document.querySelector('#accountProfileSettings').classList.toggle('is-hidden', !enabled);
  document.querySelectorAll('[data-settings-open="message"]').forEach(button => button.classList.toggle('is-hidden', !enabled));
  document.querySelector('#accountProfileEmail').textContent = user?.email || '';
  document.querySelector('#accountProfileCompany').textContent = (user?.role === 'organization'
    ? appState.account?.organization?.name : appState.contractor.account?.contractor?.name) || '—';
}

function showSettingsForm(mode) {
  settingsMode = mode;
  settingsForm.reset();
  feedback(settingsForm, mode === 'code' ? 'Введите код, отправленный на новую почту.' : '');
  const labels = { email: 'Изменить почту', code: 'Подтвердите новую почту', company: 'Изменить название компании', message: 'Обратиться в поддержку' };
  document.querySelector('#accountSettingsTitle').textContent = labels[mode];
  for (const section of ['email', 'code', 'message']) {
    const group = settingsForm.querySelector(`[data-settings-${section}]`);
    group.hidden = section !== (mode === 'company' ? 'message' : mode);
    group.querySelectorAll('input, textarea').forEach(field => { field.required = !group.hidden; field.disabled = group.hidden; });
  }
  document.querySelector('#accountSettingsMessageLabel').textContent = mode === 'company' ? 'Новое название компании' : 'Текст обращения';
  settingsForm.elements.text.maxLength = mode === 'company' ? 255 : 5000;
  settingsForm.querySelector('[type=submit]').textContent = {email: 'Получить код', code: 'Подтвердить', company: 'Сохранить', message: 'Отправить'}[mode];
  if (!settingsDialog.open) settingsDialog.showModal();
}

document.querySelectorAll('[data-settings-open]').forEach(button => button.addEventListener('click', () => showSettingsForm(button.dataset.settingsOpen)));
document.querySelector('#restartEmailChange').addEventListener('click', () => showSettingsForm('email'));
settingsForm.addEventListener('submit', async event => {
  event.preventDefault();
  const button = settingsForm.querySelector('[type=submit]');
  const fields = Object.fromEntries(new FormData(settingsForm));
  button.disabled = true;
  feedback(settingsForm, '');
  try {
    if (settingsMode === 'email') {
      await authPost('/account/settings/email/request', fields);
      showSettingsForm('code');
      return;
    }
    if (settingsMode === 'code') {
      const result = await authPost('/account/settings/email/confirm', fields);
      appState.currentUser.email = result.email;
      renderProfileSettings();
      settingsDialog.close();
      showSnackbar('Почта изменена');
      return;
    }
    const kind = settingsMode;
    await authPost('/account/settings/support', { kind, text: fields.text.trim() });
    settingsDialog.close();
    if (kind === 'company') {
      showModal('Заявка отправлена', 'В ближайшее время свяжемся с вами, чтобы уточнить детали и обновить название компании.');
    } else {
      showSnackbar('Обращение отправлено');
    }
  } catch (error) {
    feedback(settingsForm, error.message);
  } finally { button.disabled = false; }
});

async function requestAuthCode() {
  await authPost('/auth/request-code.php', { email: authEmail(), role: getAccountType() });
  cooldown(resendCodeButton, 'Отправить код повторно');
}

function setAccountType(role) {
  accountTypeInputs.forEach((input) => {
    input.checked = input.value === role;
  });
  syncFormMode();
}

async function restoreSession() {
  const startingStep = currentStep;
  const startingMode = authMode;
  try {
    const data = await apiRequest("/auth/me.php");
    appState.currentUser = data.user || null;

    if (appState.currentUser?.role) {
      setAccountType(appState.currentUser.role);
    }

    if (useDemoAccess && appState.currentUser?.accountKind !== 'employee') {
      await startDemoAccess(appState.currentUser?.role || getAccountType());
      return;
    }

    showDashboard();
  } catch (error) {
    if (currentStep === startingStep && authMode === startingMode) {
      syncFormMode();
      showStep(useDemoAccess ? 1 : 0);
    }
    window.dispatchEvent(new Event('fire:session-ready'));
  }
}

function getCode() {
  return codeInputs.map((input) => input.value).join("");
}

function setCodeError(isVisible) {
  codeError.classList.toggle("is-visible", isVisible);
  codeGrid.classList.toggle("has-error", isVisible);
}

function toNumber(value) {
  return Number(value || 0);
}

function formatDate(value) {
  if (!value) {
    return "Дата не назначена";
  }

  const date = new Date(String(value).replace(" ", "T"));

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString("ru-RU");
}

function formatDateTime(value) {
  if (!value) {
    return "Дата не назначена";
  }

  const date = new Date(String(value).replace(" ", "T"));

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getInspectionType(inspection) {
  const explicitType = String(inspection?.inspection_type || inspection?.inspectionType || "").trim();
  const title = String(inspection?.title || "").trim();
  const itemType = String(inspection?.items?.[0]?.inspection_type || inspection?.items?.[0]?.inspectionType || "").trim();
  const source = [explicitType, title, itemType].join(" ");

  if (/ежегод/ui.test(source)) {
    return "Ежегодная";
  }

  return "Ежеквартальная";
}

function getInspectionTitle(inspection) {
  if (inspection?.inspection_type === "После обслуживания") return "Ввод в эксплуатацию после обслуживания";
  return `${getInspectionType(inspection)} проверка`;
}

function isInspectionInProgress(inspection) {
  return inspection?.status === "in_progress";
}

// Do not infer completion from the mere presence of scheduled checklist rows.
function pendingObjectCheck(inspection) {
  if (getAccountType() !== "organization" || inspection?.completed_at) return "";
  const state = String(inspection?.status || "").toLowerCase();
  if (["new", "planned", "scheduled", "pending"].includes(state)) return "По плану";
  if (["overdue", "missed", "expired"].includes(state)) return "Просрочена";
  if (["in_progress", "active", "running"].includes(state)) return "В работе";
  if (["cancelled", "canceled"].includes(state)) return "Отменена";
  return !state && inspection?.planned_at ? "По плану" : "";
}

function getInspectionStatusText(inspection) {
  const pending = pendingObjectCheck(inspection);
  if (pending) return pending;
  return isInspectionInProgress(inspection) ? "В работе" : "Завершена";
}

function getInspectionDisplayDate(inspection) {
  return formatDate(inspection?.completed_at || inspection?.planned_at || inspection?.created_at);
}

function getInspectionWorkTypes(item) {
  const source = item?.work_types ?? item?.workTypes ?? [];

  if (Array.isArray(source)) {
    return source.filter(Boolean);
  }

  if (typeof source === "string" && source.trim()) {
    try {
      const parsed = JSON.parse(source);
      if (Array.isArray(parsed)) {
        return parsed.filter(Boolean);
      }
    } catch (error) {
      return source.split(/\s*;\s*/).filter(Boolean);
    }
  }

  return [];
}

function formatInspectionWorkTypes(item) {
  const workTypes = getInspectionWorkTypes(item);
  return workTypes.length ? workTypes.join("; ") : "Работы не указаны";
}

function createEmptyState(title, text) {
  const element = document.createElement("div");
  element.className = "empty-state";
  element.innerHTML = `
    <h3>${escapeHtml(title)}</h3>
    <p>${escapeHtml(text)}</p>
  `;
  return element;
}

function renderMetricCard(label, value, isSelected = false, modifier = "", showChevron = true) {
  const classes = ["metric-card"];

  if (isSelected) {
    classes.push("is-selected");
  }

  if (modifier) {
    classes.push(modifier);
  }

  return `
    <article class="${classes.join(" ")}">
      <i data-lucide="${({ 'Объекты': 'building-2', 'Помещения': 'door-open', 'Огнетушители': 'fire-extinguisher', 'Проблемы': 'circle-alert' })[label] || 'circle-check'}" class="metric-icon" aria-hidden="true"></i>
      <div class="metric-label-row">
        <p>${escapeHtml(label)}</p>
        ${showChevron ? '<span aria-hidden="true">›</span>' : ""}
      </div>
      <strong>${toNumber(value)}</strong>
    </article>
  `;
}

function getObjectStatus(object) {
  const broken = toNumber(object.broken_total);
  const needsCheck = toNumber(object.needs_check_total);
  const total = toNumber(object.extinguishers_total);
  const problemType = getObjectProblemType(object);

  if (problemType) {
    return problemType;
  }

  if (!total) {
    return "огнетушителей пока нет";
  }

  if (broken > 0) {
    return `${total} огнетушителей · ${broken} неисправн.`;
  }

  if (needsCheck > 0) {
    return `${total} огнетушителей · ${needsCheck} требуют проверки`;
  }

  return `${total} огнетушителей · все в норме`;
}

function getObjectProblemType(object) {
  const title = String(object?.latest_issue_title || "").trim();

  if (!title) {
    return "";
  }

  return title.replace(/^Огнетушитель\s+№\s*[^:]+:\s*/ui, "");
}

function hasObjectProblem(object) {
  return Boolean(getObjectProblemType(object));
}

function resetObjectForm() {
  objectSteps[0].querySelectorAll("input").forEach((input) => {
    input.value = "";
  });
  objectSteps[0].querySelectorAll(".document-grid").forEach((grid) => {
    grid.innerHTML = "";
  });
  roomsList.innerHTML = "";
  roomCount = 0;
}

function formatQuantity(value, forms) {
  const count = toNumber(value);
  const mod = count % 100;
  const index = mod >= 11 && mod <= 14 ? 2 : count % 10 === 1 ? 0 : count % 10 >= 2 && count % 10 <= 4 ? 1 : 2;
  return `${count} ${forms[index]}`;
}

function renderWorkspaceHeading(container, objects) {
  let heading = container.querySelector('.workspace-heading');
  if (!heading) {
    heading = document.createElement('section');
    heading.className = 'workspace-heading';
    container.prepend(heading);
  }
  const contractor = getAccountType() === 'contractor';
  const organizationName = appState.currentUser?.companyName || appState.currentUser?.organization_name || objects[0]?.organization_name;
  const addAction = heading.querySelector('#addObjectButton');
  heading.innerHTML = `
    <p class="workspace-eyebrow">${contractor ? 'Кабинет подрядчика' : 'Кабинет организации'}</p>
    <h1>${escapeHtml(contractor ? 'Мои объекты' : organizationName || 'Мои объекты')}</h1>
    <div class="workspace-totals"><span><i data-lucide="building-2" aria-hidden="true"></i>${formatQuantity(objects.length, ['объект', 'объекта', 'объектов'])}</span><span><i data-lucide="fire-extinguisher" aria-hidden="true"></i>${formatQuantity(objects.reduce((sum, object) => sum + toNumber(object.extinguishers_total), 0), ['огнетушитель', 'огнетушителя', 'огнетушителей'])}</span></div>`;
  if (addAction) heading.append(addAction);
}

function renderObjectTile(object) {
  const problem = getObjectProblemType(object);
  const total = toNumber(object.extinguishers_total);
  const needsCheck = toNumber(object.needs_check_total) > 0;
  return `
    <span class="object-tile-heading"><span class="object-tile-icon"><i data-lucide="building-2" aria-hidden="true"></i></span><span class="object-tile-identity"><strong>${escapeHtml(object.name || 'Объект')}</strong><small>${escapeHtml(object.address || 'Адрес не указан')}</small></span><i data-lucide="chevron-right" class="tile-chevron" aria-hidden="true"></i></span>
    <span class="object-tile-footer"><span>${formatQuantity(total, ['огнетушитель', 'огнетушителя', 'огнетушителей'])}</span><span class="object-tile-status${problem ? ' has-problem' : ''}"><i data-lucide="${problem || needsCheck ? 'circle-alert' : total ? 'circle-check' : 'circle-dashed'}" aria-hidden="true"></i>${problem ? 'Есть замечания' : needsCheck ? 'Требуют проверки' : total ? 'В норме' : 'Не заполнен'}</span></span>`;
}

function renderInspectionTile(check, inProgress) {
  const date = getInspectionDisplayDate(check);
  const parts = date.split('.');
  const month = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'][Number(parts[1]) - 1] || '';
  return `<span class="inspection-date"><strong>${escapeHtml(parts[0] || '—')}</strong><small>${escapeHtml(month)}</small></span><span class="inspection-tile-content"><strong>${escapeHtml(getInspectionTitle(check).replace(' проверка', ''))}</strong><small>${escapeHtml(check.object_name || 'Объект')}</small><span class="inspection-tile-meta"><span class="status-dot${inProgress ? ' is-pending' : ''}"></span>${escapeHtml(getInspectionStatusText(check))}<span>· ${escapeHtml(date)}</span></span></span><i data-lucide="${inProgress ? 'clock-3' : 'chevron-right'}" class="tile-chevron" aria-hidden="true"></i>`;
}

function renderDashboard() {
    renderWorkspaceHeading(organizationDashboard, appState.dashboard.objects || []);
    window.FireViews.objects(organizationDashboard.querySelector('.dashboard-object-list'), { objects: appState.dashboard.objects || [], variant: 'dashboard', onOpen: openObjectSummary });
    window.FireViews.inspections(organizationDashboard.querySelector('.dashboard-check-list'), appState.dashboard.checks || [], check => openCheckDetail(check, 'dashboard'));
    const upcoming = appState.dashboard.upcoming;
    window.FireViews.upcoming(organizationDashboard.querySelector('[aria-labelledby="upcomingCheckTitle"]'), Array.isArray(upcoming) ? upcoming : upcoming ? [upcoming] : [], openObjectSummary);
  }

async function loadDashboard() {
  try {
    const [dashboard, objectData] = await Promise.all([
      apiRequest('/organization/dashboard.php'),
      apiRequest('/organization/objects.php').catch(() => ({ objects: [] })),
    ]);
    const details = new Map((objectData.objects || []).map((object) => [String(object.id), object]));
    appState.dashboard = { ...dashboard, objects: (dashboard.objects || []).map((object) => ({ ...details.get(String(object.id)), ...object })) };
    renderDashboard();
  } catch (error) {
    showSnackbar(error.message);
  }
}

function getContractorObjectStatus(object) {
  const pending = toNumber(object.pending_requests);
  const replacements = toNumber(object.replacement_total);
  const needsCheck = toNumber(object.needs_check_total);
  const problemType = getObjectProblemType(object);

  if (problemType) {
    return problemType;
  }

  if (pending > 0) {
    return "Требуется проверка";
  }

  if (replacements > 0) {
    return "Есть замены";
  }

  if (needsCheck > 0) {
    return "Требуют проверки";
  }

  return "Проверка не запрошена";
}

function renderContractorDashboard() {
    renderWorkspaceHeading(contractorDashboard, appState.contractor.dashboard.objects || []);
    renderContractorObjectList(contractorDashboard.querySelector('.contractor-dashboard-object-list'), appState.contractor.dashboard.objects || [], 'Начать проверку');
    window.FireViews.upcoming(contractorDashboard.querySelector('.contractor-upcoming-check-list'), appState.contractor.dashboard.upcoming || [], openContractorObjectSummary, true);
    window.FireViews.inspections(contractorDashboard.querySelector('.contractor-completed-check-list'), appState.contractor.dashboard.checks || [], check => openCheckDetail(check, 'contractorDashboard'), true);
  }

async function loadContractorDashboard() {
  try {
    appState.contractor.dashboard = await apiRequest("/contractor/dashboard.php");
    renderContractorDashboard();
  } catch (error) {
    showSnackbar(error.message);
  }
}

function renderSummary() {
    window.FireViews.summary(summaryScreen.querySelector('.metric-grid'), summaryScreen.querySelector('[data-summary-objects-section]'), summaryScreen.querySelector('[data-summary-issues-section]'), appState.summary, getAccountType() === 'contractor' ? openContractorObjectSummary : openObjectSummary,
      getAccountType() === 'organization' ? id => openObjectSummary(id, 'issues') : undefined);
  }

async function loadSummary() {
  try {
    appState.summary = await apiRequest("/" + getAccountType() + "/summary.php");
    renderSummary();
  } catch (error) {
    showSnackbar(error.message);
  }
}

function renderEmployeeCard(employee) {
  const card = createEmployeeCard(employee.full_name, employee.email);
  card.querySelector("[data-remove-employee]").addEventListener("click", async () => {
    try {
      await apiRequest(`/organization/employees.php?id=${encodeURIComponent(employee.id)}`, { method: "DELETE" });
      await loadAccount();
      showSnackbar("Сотрудник удален");
    } catch (error) {
      showSnackbar(error.message);
    }
  });
  return card;
}

function renderDocumentItem(documentData) {
  const item = document.createElement("div");
  item.className = "document-item";
  item.innerHTML = `
    <span class="document-icon">FILE</span>
    <a class="document-name document-download" href="${getFileUrl(documentData.id, true)}">${escapeHtml(documentData.name)}</a>
    <button type="button" class="document-action is-danger" data-account-remove-document>Удалить</button>
  `;
  item.querySelector("[data-account-remove-document]").addEventListener("click", async () => {
    try {
      await apiRequest(`/files.php?id=${encodeURIComponent(documentData.id)}`, { method: "DELETE" });
      await loadAccount();
      showSnackbar("Документ удален");
    } catch (error) {
      showSnackbar(error.message);
    }
  });
  return item;
}

function renderAccount() {
  renderProfileSettings();
  employeeList.innerHTML = "";
  const members = appState.account.members || [];
  if (!members.length) {
    employeeList.append(createEmptyState("Сотрудников пока нет", "Добавьте сотрудников, которые будут работать с объектами."));
  } else {
    members.forEach((employee) => {
      employeeList.append(renderEmployeeCard(employee));
    });
  }


  if (!contractorPlanList.children.length) {
    addContractorPlanRow();
  } else {
    refreshContractorPlanOptions();
  }
  refreshInviteObjectOptions();
  window.FireTeam?.setAccount(appState.account, appState.currentUser);
}

async function loadAccount() {
  try {
    appState.account = await apiRequest("/organization/account.php");
    renderAccount();
  } catch (error) {
    showSnackbar(error.message);
  }
}

function renderContractorAccount() {
  renderProfileSettings();
  const clients = appState.contractor.account.clients || [];
  clientList.innerHTML = "";

  if (!clients.length) {
    clientList.append(createEmptyState("Клиентов пока нет", "Когда организация пригласит вас как подрядчика, она появится здесь."));
    window.FireTeam?.setAccount(appState.contractor.account, appState.currentUser);
    return;
  }

  clients.forEach((client) => {
    const card = document.createElement("div");
    card.className = "client-card";
    card.innerHTML = `
      <span class="employee-info">
        <strong>${escapeHtml(client.name)}</strong>
        <span>${client.status === "active" ? "Активная привязка" : "Привязка приостановлена"}</span>
      </span>
    `;
    clientList.append(card);
  });
  window.FireTeam?.setAccount(appState.contractor.account, appState.currentUser);
}

async function loadContractorAccount() {
  try {
    appState.contractor.account = await apiRequest("/contractor/account.php");
    renderContractorAccount();
  } catch (error) {
    showSnackbar(error.message);
  }
}

function renderObjectCard(object) {
  const card = document.createElement('article');
  card.className = 'object-list-card';
  const openButton = document.createElement('button');
  openButton.type = 'button';
  openButton.className = 'dashboard-object-row';
  openButton.innerHTML = renderObjectTile(object);
  openButton.addEventListener('click', () => openObjectSummary(object.id));
  card.append(openButton);
  return card;
}


function renderObjects() {
    window.FireViews.objects(organizationObjects, { objects: appState.objects || [], variant: 'objects', onOpen: openObjectSummary });
  }

async function loadObjects() {
  try {
    const data = await apiRequest("/organization/objects.php");
    appState.objects = data.objects || [];
    renderObjects();
  } catch (error) {
    showSnackbar(error.message);
  }
}

function renderContractorObjectCard(object, actionLabel = "Начать проверку") {
  const card = document.createElement("article");
  card.className = `contractor-object-card${hasObjectProblem(object) ? " is-problem" : ""}`;
  card.innerHTML = `
    <button type="button" class="contractor-object-open" data-open-contractor-object>${renderObjectTile(object)}</button>
    <div class="contractor-object-stats">
      <div>
        <p>Огнетушители</p>
        <strong>${toNumber(object.extinguishers_total)}</strong>
      </div>
      <div>
        <p>Требуют проверки</p>
        <strong>${toNumber(object.needs_check_total)}</strong>
      </div>
      <div>
        <p>Замена</p>
        <strong>${toNumber(object.replacement_total)}</strong>
      </div>
    </div>
    <div class="contractor-object-actions">
      <span class="contractor-client"><i data-lucide="briefcase-business" aria-hidden="true"></i>${escapeHtml(object.organization_name || 'Организация')}</span>
      <button type="button" class="primary-button contractor-start-button" data-start-contractor-object aria-label="${escapeHtml(actionLabel)}: ${escapeHtml(object.name || 'Объект')}"><i data-lucide="clipboard-check" aria-hidden="true"></i>Проверить</button>
    </div>
  `;

  card.querySelector("[data-open-contractor-object]").addEventListener("click", () => {
    openContractorObjectSummary(object.id);
  });
  card.querySelector("[data-start-contractor-object]").addEventListener("click", () => {
    openContractorObject(object.id);
  });

  return card;
}

function renderContractorObjectList(container, objects, actionLabel = 'Начать проверку') {
    window.FireViews.objects(container, { objects, variant: 'contractor', onOpen: openContractorObjectSummary, onStart: openContractorObject, actionLabel,
      employee: appState.currentUser?.accountKind === 'employee' });
  }

function renderContractorObjects() {
  renderContractorObjectList(contractorObjects, appState.contractor.objects || [], "Начать проверку");
}

async function loadContractorObjects() {
  try {
    const data = await apiRequest("/contractor/objects.php");
    appState.contractor.objects = data.objects || [];
    renderContractorObjects();
  } catch (error) {
    showSnackbar(error.message);
  }
}

async function loadContractorObjectSelect() {
  try {
    const data = await apiRequest("/contractor/objects.php");
    appState.contractor.objects = data.objects || [];
    renderContractorObjectList(contractorObjectSelectList, appState.contractor.objects, "Выбрать");
  } catch (error) {
    showSnackbar(error.message);
  }
}

async function openContractorObject(objectId, {resume = false} = {}) {
  try {
    const data = await apiRequest(`/contractor/object.php?id=${encodeURIComponent(objectId)}`);
    appState.contractor.currentObjectId = objectId;
    appState.contractor.currentObject = data;
    if (data.draft?.items?.length) {
      appState.contractor.inspectionDrafts[objectId] = {
        items: data.draft.items,
        inspectionType: data.draft.inspectionType || "Ежеквартальная",
        comment: data.draft.comment || "",
      };
    }
    applyContractorInspectionDraft(objectId);
    renderContractorEmployeeSelect();
    // Only a contractor owner may choose a different author from a saved draft.
    if (appState.currentUser?.accountKind !== "employee" && data.draft?.employeeName) {
      const hasSavedEmployee = Array.from(inspectionEmployeeSelect.options).some((option) => option.value === data.draft.employeeName);
      if (!hasSavedEmployee) {
        inspectionEmployeeSelect.append(new Option(data.draft.employeeName, data.draft.employeeName));
      }
      inspectionEmployeeSelect.value = data.draft.employeeName;
    }
    inspectionTypeSelect.value = data.draft?.inspectionType || "Ежеквартальная";
    renderContractorInspectionList();
    if (resume && (data.draft?.items?.length || appState.contractor.inspectionDrafts[objectId]?.items?.length)) {
      showContractorInspection();
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else {
      showContractorEmployeeSelect("inspection");
      if (resume) showSnackbar("Черновик не найден. Выберите параметры проверки.");
    }
  } catch (error) {
    showSnackbar(error.message);
  }
}

async function openContractorObjectSummary(objectId) {
  try {
    const data = await apiRequest(`/contractor/object.php?id=${encodeURIComponent(objectId)}`);
    appState.currentObjectId = objectId;
    appState.currentObject = data;
    appState.contractor.currentObjectId = objectId;
    appState.contractor.currentObject = data;
    renderObjectSummary();
    setObjectEditMode(false);
    showObjectSummary();
    setSummaryTab("structure");
  } catch (error) {
    showSnackbar(error.message);
  }
}

function renderObjectSummary() {
  const data = appState.currentObject;
  if (!data) {
    return;
  }

  objectSummaryScreen.querySelector("#objectSummaryTitle").textContent = data.object.name;

  const metrics = data.metrics || {};
  const structurePanel = objectSummaryScreen.querySelector("[data-summary-panel='structure']");
  const issuesPanel = objectSummaryScreen.querySelector("[data-summary-panel='issues']");
  const checksPanel = objectSummaryScreen.querySelector("[data-summary-panel='checks']");
  const rooms = data.rooms || [];
  const extinguishers = data.extinguishers || [];
  const issues = data.issues || [];
  const inspections = data.inspections || [];
  const isContractor = getAccountType() === "contractor";
  const isEmployee = appState.currentUser?.accountKind === 'employee';

  objectSummaryScreen.querySelector('[data-summary-tab="employees"]')?.classList.toggle('is-hidden', isEmployee);
  if (isEmployee && getActiveSummaryTab() === 'employees') setSummaryTab('structure');

  addExtinguisherButton.classList.remove("is-hidden");
  addIssueButton.classList.remove("is-hidden");
  editObjectButton.classList.remove("is-hidden");
  downloadObjectExcelButton.classList.toggle("is-hidden", !isContractor);
  downloadObjectPdfButton.classList.toggle("is-hidden", !isContractor);

  structurePanel.innerHTML = `
    <div class="structure-stats">
      <div><span>Помещения</span><strong>${rooms.length}</strong></div>
      <div><span>${isContractor ? "Огнетуш." : "Огнетушители"}</span><strong>${toNumber(metrics.total)}</strong></div>
      <div><span>В норме</span><strong>${toNumber(metrics.ok)}</strong></div>
      <div><span>Проблемы</span><strong>${issues.length}</strong></div>
    </div>
  `;

  if (!extinguishers.length) {
    structurePanel.append(createEmptyState("Огнетушителей пока нет", "Добавьте огнетушитель, чтобы он появился в структуре объекта."));
  } else {
    const zone = document.createElement("section");
    zone.className = "fire-zone";
    zone.innerHTML = `
      <div class="fire-zone-head">
        <h3>Таблица огнетушителей</h3>
      </div>
      <div class="extinguisher-table"></div>
    `;
    const table = zone.querySelector(".extinguisher-table");
    extinguishers.forEach((extinguisher) => {
      const line = document.createElement("button");
      line.type = "button";
      line.className = "extinguisher-line";
      line.dataset.status = extinguisher.status || 'ok';
      line.dataset.extinguisherId = extinguisher.id || "";
      line.setAttribute("aria-label", `Открыть огнетушитель № ${getExtinguisherNumber(extinguisher) || "без номера"}`);
      const statusText = getExtinguisherStatusText(extinguisher);
      const statusClass = ["broken", "decommissioned"].includes(extinguisher.status) ? " is-dark" : "";
      line.innerHTML = `
        <div class="extinguisher-card-main">
          <span class="extinguisher-card-number">№ ${escapeHtml(getExtinguisherNumber(extinguisher) || "Не указан")}</span>
          <strong class="extinguisher-card-name">${escapeHtml(getExtinguisherTypeMark(extinguisher) || "Наименование не указано")}</strong>
          <span class="extinguisher-card-place">
            <span>${escapeHtml(formatExtinguisherPlace(extinguisher) || "Помещение не указано")}</span>
            ${separateLocation(extinguisher) ? `<span class="extinguisher-card-exact-place">${escapeHtml(separateLocation(extinguisher))}</span>` : ""}
          </span>
        </div>
        <strong class="extinguisher-status${statusClass}">${escapeHtml(statusText)}</strong>
        <span class="extinguisher-card-arrow" aria-hidden="true">›</span>
      `;
      line.addEventListener("click", () => openExtinguisherDetail(extinguisher.id));
      table.append(line);
    });
    structurePanel.append(zone);
  }

  issuesPanel.innerHTML = "";
  if (!issues.length) {
    issuesPanel.append(createEmptyState("Проблем пока нет", "Зафиксированные неисправности появятся здесь."));
  } else {
    const list = document.createElement("ul");
    list.className = "summary-list";
    issues.forEach((issue) => {
      const item = document.createElement("li");
      item.className = `object-issue-item${issue.status === "resolved" ? " is-resolved" : " is-open"}`;
      item.innerHTML = `
        <strong>${escapeHtml(issue.title)}</strong>
        ${issue.service_action ? `<small class="issue-service-status">${issue.service_action === "recharge" ? "Отправлен на перезарядку" : "Отправлен на замену"}</small>` : ""}
        ${issue.comment ? `<small>${escapeHtml(issue.comment)}</small>` : ""}
        ${issue.photo_file_id ? `<a class="uploaded-photo-link" href="${getFileUrl(issue.photo_file_id)}" target="_blank" rel="noopener"><img src="${getFileUrl(issue.photo_file_id)}" alt="Фото неисправности" /></a>` : ""}
      `;
      list.append(item);
    });
    issuesPanel.append(list);
  }

  checksPanel.innerHTML = "";
  if (!inspections.length) {
    checksPanel.append(createEmptyState("Проверок пока нет", "История проверок появится после завершения первой проверки."));
  } else {
    inspections.forEach((inspection) => {
      const button = document.createElement("button");
      button.type = "button";
      const inProgress = isInspectionInProgress(inspection) || !!pendingObjectCheck(inspection);
      button.className = `check-row${inProgress ? " is-in-progress" : ""}`;
      button.disabled = inProgress;
      button.innerHTML = `
        <span>${escapeHtml(getInspectionTitle(inspection))} · ${escapeHtml(getInspectionDisplayDate(inspection))}</span>
        <span class="check-status${inProgress ? " is-progress" : " is-ok"}">${escapeHtml(getInspectionStatusText(inspection))}</span>
      `;
      if (!inProgress) {
        button.addEventListener("click", () => openCheckDetail(inspection, "objectSummary"));
      }
      checksPanel.append(button);
    });
  }
  window.FireTeam?.setObject(Number(data.object.id), appState.currentUser);
}

function getObjectEditRoomKey(room) {
  return [
    room.building_name || "",
    room.floor_name || "",
    room.name || "",
  ].join("||");
}

function getObjectEditRoomGroups(rooms) {
  const groups = [];
  const groupByKey = new Map();

  rooms.forEach((room) => {
    const key = getObjectEditRoomKey(room);

    if (!groupByKey.has(key)) {
      const group = {
        name: room.name || "",
        floorName: room.floor_name || "",
        buildingName: room.building_name || "",
        locations: [],
      };
      groupByKey.set(key, group);
      groups.push(group);
    }

    groupByKey.get(key).locations.push({
      id: room.id || "",
      fireZone: room.fire_zone || "",
      extinguishersCount: toNumber(room.extinguishers_count),
    });
  });

  return groups.length
    ? groups
    : [{ name: "", floorName: "", buildingName: "", locations: [{ id: "", fireZone: "", extinguishersCount: 0 }] }];
}

function createObjectEditLocationRow(location = {}) {
  const row = document.createElement("div");
  const roomId = location.id || "";
  const clientKey = roomId ? `room:${roomId}` : `new:${++objectEditRoomCounter}`;
  row.className = "object-edit-location-row";
  row.dataset.roomClientKey = clientKey;
  row.dataset.roomId = roomId;
  row.innerHTML = `
    <input type="text" placeholder="Место расположения" aria-label="Место расположения" data-edit-location />
    <button type="button" class="location-remove-button" data-edit-remove-location aria-label="Удалить место расположения">&times;</button>
  `;
  row.querySelector("[data-edit-location]").value = location.fireZone || "";
  return row;
}

function createObjectEditRoomCard(group = {}) {
  const card = document.createElement("section");
  card.className = "object-edit-card";
  card.innerHTML = `
    <div class="object-edit-card-head">
      <h3>Помещение</h3>
      <button type="button" class="document-action is-danger" data-edit-remove-room>Удалить</button>
    </div>
    <div class="object-edit-grid">
      <input type="text" placeholder="Название помещения" aria-label="Название помещения" data-edit-room-name />
      <input type="text" placeholder="Количество этажей" aria-label="Количество этажей" inputmode="numeric" data-edit-room-floor />
    </div>
    <div class="object-edit-locations" data-edit-location-list></div>
    <button type="button" class="secondary-button compact-button" data-edit-add-location>Добавить место</button>
  `;

  card.querySelector("[data-edit-room-name]").value = group.name || "";
  card.querySelector("[data-edit-room-floor]").value = group.floorName || "";

  const locations = group.locations?.length ? group.locations : [{ fireZone: "" }];
  locations.forEach((location) => {
    card.querySelector("[data-edit-location-list]").append(createObjectEditLocationRow(location));
  });

  return card;
}

function getObjectEditPlaceOptions(formElement) {
  return Array.from(formElement.querySelectorAll(".object-edit-location-row")).map((row) => {
    const card = row.closest(".object-edit-card");
    const roomName = card.querySelector("[data-edit-room-name]")?.value.trim() || "";
    const floorName = card.querySelector("[data-edit-room-floor]")?.value.trim() || "";
    const location = row.querySelector("[data-edit-location]")?.value.trim() || "";
    const labelParts = [roomName, floorName, location].filter(Boolean);

    return {
      key: row.dataset.roomClientKey,
      label: labelParts.length ? labelParts.join(" · ") : "Место без названия",
    };
  });
}

function refreshObjectEditPlaceSelects(formElement) {
  const options = getObjectEditPlaceOptions(formElement);

  formElement.querySelectorAll("[data-edit-ext-room]").forEach((select) => {
    const selectedValue = select.dataset.selectedRoomKey || select.value || "";
    select.innerHTML = "";

    const emptyOption = document.createElement("option");
    emptyOption.value = "";
    emptyOption.textContent = "Место не выбрано";
    select.append(emptyOption);

    options.forEach((optionData) => {
      const option = document.createElement("option");
      option.value = optionData.key;
      option.textContent = optionData.label;
      select.append(option);
    });

    if (selectedValue && options.some((optionData) => optionData.key === selectedValue)) {
      select.value = selectedValue;
    } else {
      select.value = "";
      select.dataset.selectedRoomKey = "";
    }
  });
}

function refreshObjectEditControls(formElement) {
  const selectedRoomKeys = new Set(
    Array.from(formElement.querySelectorAll("[data-edit-ext-room]"))
      .map((select) => select.value)
      .filter(Boolean)
  );

  formElement.querySelectorAll(".object-edit-card").forEach((card) => {
    const rows = Array.from(card.querySelectorAll(".object-edit-location-row"));
    const hasSelectedLocation = rows.some((row) => selectedRoomKeys.has(row.dataset.roomClientKey));
    const removeRoomButton = card.querySelector("[data-edit-remove-room]");

    if (!removeRoomButton) {
      return;
    }

    removeRoomButton.disabled = hasSelectedLocation;

    rows.forEach((row) => {
      const removeButton = row.querySelector("[data-edit-remove-location]");
      removeButton.disabled = rows.length === 1 || selectedRoomKeys.has(row.dataset.roomClientKey);
    });
  });
}

function renderObjectEditExtinguishers(formElement, extinguishers) {
  const list = formElement.querySelector("[data-edit-extinguisher-list]");
  list.innerHTML = "";

  if (!extinguishers.length) {
    list.append(createEmptyState("Огнетушителей пока нет", "После добавления огнетушители можно будет изменить здесь."));
    return;
  }

  extinguishers.forEach((extinguisher) => {
    const card = document.createElement("section");
    card.className = "object-edit-card";
    card.dataset.extinguisherId = extinguisher.id || "";
    card.innerHTML = `
      <div class="object-edit-card-head">
        <h3>Огнетушитель</h3>
        <span>${escapeHtml(getExtinguisherStatusText(extinguisher))}</span>
      </div>
      <div class="object-edit-grid">
        <input type="text" placeholder="Присвоенный номер" aria-label="Присвоенный номер огнетушителя" data-edit-ext-number />
      </div>
      <select aria-label="Место размещения огнетушителя" data-edit-ext-room></select>
    `;
    card.querySelector("[data-edit-ext-number]").value = extinguisher.number || "";
    card.querySelector("[data-edit-ext-room]").dataset.selectedRoomKey = extinguisher.room_id ? `room:${extinguisher.room_id}` : "";
    list.append(card);
  });
}

function renderObjectEditForm() {
  const data = appState.currentObject;

  if (!data) {
    return;
  }

  objectEditRoomCounter = 0;
  const groups = getObjectEditRoomGroups(data.rooms || []);
  objectEditPanel.innerHTML = `
    <div class="object-edit-form" data-object-edit-form>
      <section class="object-edit-section">
        <h2>Параметры объекта</h2>
        <div class="object-edit-grid">
          <input type="text" placeholder="Название объекта" aria-label="Название объекта" data-edit-object-name />
          <input type="text" placeholder="Адрес" aria-label="Адрес" data-edit-object-address />
        </div>
      </section>
      <section class="object-edit-section">
        <div class="object-edit-section-head">
          <h2>Структура объекта</h2>
          <button type="button" class="secondary-button compact-button" data-edit-add-room>Добавить помещение</button>
        </div>
        <div class="object-edit-list" data-edit-room-list></div>
      </section>
      <section class="object-edit-section">
        <h2>Огнетушители</h2>
        <div class="object-edit-list" data-edit-extinguisher-list></div>
      </section>
      <div class="object-edit-actions">
        <button type="button" class="secondary-button" data-cancel-object-edit>Отменить</button>
        <button type="button" class="primary-button" data-save-object-edit>Сохранить</button>
      </div>
      <section class="object-delete-zone">
        <div>
          <strong>Удаление объекта</strong>
          <span>Будут удалены огнетушители, проверки, неисправности и история объекта.</span>
        </div>
        <button type="button" class="danger-button" data-delete-object>Удалить объект</button>
      </section>
    </div>
  `;

  if (getAccountType() === "contractor") {
    objectEditPanel.querySelectorAll("[data-edit-object-name], [data-edit-object-address]").forEach((field) => field.readOnly = true);
    objectEditPanel.querySelector(".object-delete-zone")?.remove();
  }

  const formElement = objectEditPanel.querySelector("[data-object-edit-form]");
  formElement.querySelector("[data-edit-object-name]").value = data.object.name || "";
  formElement.querySelector("[data-edit-object-address]").value = data.object.address || "";

  const roomList = formElement.querySelector("[data-edit-room-list]");
  groups.forEach((group) => {
    roomList.append(createObjectEditRoomCard(group));
  });

  renderObjectEditExtinguishers(formElement, data.extinguishers || []);
  refreshObjectEditPlaceSelects(formElement);
  refreshObjectEditControls(formElement);
}

function setObjectEditMode(isEditing) {
  objectSummaryScreen.classList.toggle("is-editing", isEditing);
  objectEditPanel.classList.toggle("is-hidden", !isEditing);

  if (isEditing) {
    renderObjectEditForm();
  }
}

function collectObjectEditFormData() {
  const formElement = objectEditPanel.querySelector("[data-object-edit-form]");
  const rooms = [];

  formElement.querySelectorAll(".object-edit-card").forEach((card) => {
    if (!card.querySelector("[data-edit-room-name]")) {
      return;
    }

    const roomName = card.querySelector("[data-edit-room-name]")?.value.trim() || "";
    const floorName = card.querySelector("[data-edit-room-floor]")?.value.trim() || "";

    if (!roomName) {
      return;
    }

    card.querySelectorAll(".object-edit-location-row").forEach((row) => {
      rooms.push({
        id: row.dataset.roomId || "",
        clientKey: row.dataset.roomClientKey,
        name: roomName,
        floorName,
        fireZone: row.querySelector("[data-edit-location]")?.value.trim() || "",
        buildingName: "",
      });
    });
  });

  const extinguishers = Array.from(formElement.querySelectorAll("[data-extinguisher-id]")).map((card) => ({
    id: card.dataset.extinguisherId,
    number: card.querySelector("[data-edit-ext-number]")?.value.trim() || "",
    roomClientKey: card.querySelector("[data-edit-ext-room]")?.value || "",
  }));

  return {
    name: formElement.querySelector("[data-edit-object-name]")?.value.trim() || "",
    address: formElement.querySelector("[data-edit-object-address]")?.value.trim() || "",
    rooms,
    extinguishers,
  };
}

async function openObjectSummary(objectId, initialTab = "structure") {
  try {
    appState.currentObjectId = objectId;
    appState.currentObject = await apiRequest(`/${getAccountType()}/object.php?id=${encodeURIComponent(objectId)}`);
    if (getAccountType() === "contractor") {
      appState.contractor.currentObjectId = objectId;
      appState.contractor.currentObject = appState.currentObject;
    }
    renderObjectSummary();
    setObjectEditMode(false);
    showObjectSummary();
    setSummaryTab(initialTab);
  } catch (error) {
    showSnackbar(error.message);
  }
}

function openCheckDetail(inspection, returnView = "objectSummary") {
  if (isInspectionInProgress(inspection)) {
    showSnackbar("Проверка еще в работе");
    return;
  }

  checkDetailReturnView = returnView;
  checkDetailScreen.classList.toggle("ci-report", getAccountType() === "contractor");
  appState.currentInspection = inspection;
  checkDetailTitle.textContent = getInspectionTitle(inspection);
  checkDetailList.innerHTML = "";
  const items = inspection.items || [];
  if (inspection.summary_comment) {
    const comment = document.createElement('li');
    comment.className = 'check-detail-row';
    comment.textContent = 'Комментарий ко всей проверке: ' + inspection.summary_comment;
    checkDetailList.append(comment);
  }

  if (!items.length) {
    checkDetailList.append(createEmptyState("Детали проверки пока не заполнены", "После отчета подрядчика здесь появятся замечания и результаты."));
  } else {
    items.forEach((item) => {
      const row = document.createElement("div");
      row.className = "check-detail-row";
      row.innerHTML = `
        <span>
          <strong>${escapeHtml(formatExtinguisherTitle(item))}</strong>
          <small>${escapeHtml(item.place || "Помещение не указано")}</small>
          ${getInspectionItemExactPlace(item) ? `<small>${escapeHtml(getInspectionItemExactPlace(item))}</small>` : ""}
          <small>${escapeHtml(item.check_type || "Проверка")} · ${escapeHtml(item.result || "Результат не указан")}</small>
          <small>Работы: ${escapeHtml(formatInspectionWorkTypes(item))}</small>
          ${item.comment ? `<small>Комментарий: ${escapeHtml(item.comment)}</small>` : ""}
          ${photoIds(item).map(id => photoMarkup(id)).join("")}
        </span>
      `;
      checkDetailList.append(row);
    });
  }

  const hasReportRows = Boolean(items.length);
  downloadReportExcelButton.classList.toggle("is-hidden", !hasReportRows);
  downloadReportPdfButton.classList.toggle("is-hidden", !hasReportRows);
  showCheckDetail();
}

function openDashboardChecksOverview() {
  checkDetailReturnView = "dashboard";
  appState.currentInspection = null;
  checkDetailTitle.textContent = "Проверки";
  checkDetailList.innerHTML = "";
  downloadReportExcelButton.classList.add("is-hidden");
  downloadReportPdfButton.classList.add("is-hidden");

  const checks = appState.dashboard.checks || [];
  if (!checks.length) {
    checkDetailList.append(createEmptyState("Проверок пока нет", "Когда подрядчик завершит проверку, она появится здесь."));
  } else {
    checks.forEach((check) => {
      const row = document.createElement("button");
      const inProgress = isInspectionInProgress(check) || !!pendingObjectCheck(check);
      row.type = "button";
      row.className = `check-row${inProgress ? " is-in-progress" : ""}`;
      row.disabled = inProgress;
      row.innerHTML = `
        <span>${escapeHtml(getInspectionTitle(check))} · ${escapeHtml(check.object_name || "Объект")} · ${escapeHtml(getInspectionDisplayDate(check))}</span>
        <span class="check-status${inProgress ? " is-progress" : " is-ok"}">${escapeHtml(getInspectionStatusText(check))}</span>
      `;
      if (!inProgress) {
        row.addEventListener("click", () => openCheckDetail(check, "dashboard"));
      }
      checkDetailList.append(row);
    });
  }

  showCheckDetail();
}

function collectObjectFormData() {
  const firstStepInputs = Array.from(objectSteps[0].querySelectorAll("input"));
  const rooms = Array.from(roomsList.querySelectorAll(".room-block")).flatMap((roomBlock) => {
    const roomName = roomBlock.querySelector("[data-room-name]")?.value.trim() || "";
    const floorName = roomBlock.querySelector("[data-room-floor]")?.value.trim() || "";
    const locations = Array.from(roomBlock.querySelectorAll(".location-row"))
      .map((row) => ({
        name: row.querySelector("[data-location-input]")?.value.trim() || "",
        extinguisherCount: toNumber(row.querySelector("[data-location-count]")?.value),
      }))
      .filter((location) => location.name || location.extinguisherCount > 0);
    const locationMap = new Map();

    locations.forEach((location) => {
      const key = location.name || "Без места";
      const current = locationMap.get(key) || 0;
      locationMap.set(key, current + location.extinguisherCount);
    });

    if (!locationMap.size) {
      return [
        {
          name: roomName,
          floorName,
          fireZone: "",
          buildingName: "",
          extinguisherCount: 0,
        },
      ];
    }

    return Array.from(locationMap.entries()).map(([location, extinguisherCount]) => ({
      name: roomName,
      floorName,
      fireZone: location === "Без места" ? "" : location,
      buildingName: "",
      extinguisherCount,
    }));
  });

  return {
    name: firstStepInputs[0]?.value.trim() || "",
    address: firstStepInputs[1]?.value.trim() || "",
    rooms,
  };
}

function setSelectOptions(select, placeholder, items, getLabel) {
  if (!select) {
    return;
  }

  select.innerHTML = "";

  const placeholderOption = document.createElement("option");
  placeholderOption.value = "";
  placeholderOption.textContent = placeholder;
  placeholderOption.selected = true;
  select.append(placeholderOption);

  items.forEach((item) => {
    const option = document.createElement("option");
    option.value = item.id || item.value || "";
    option.textContent = getLabel(item);
    select.append(option);
  });
}

function uniqueFormValues(items, key) {
  const values = [];

  items.forEach((item) => {
    const value = item[key];

    if (value && !values.includes(value)) {
      values.push(value);
    }
  });

  return values.map((value) => ({ id: value, value }));
}

function getAddExtinguisherPlaceOptions() {
  const currentObject = addExtinguisherReturnTarget === "contractorInspection"
    ? (appState.contractor.currentObject || {})
    : (appState.currentObject || {});
  const rooms = currentObject.rooms || [];
  const options = [];

  rooms.forEach((room) => {
    getExpandedRoomFloors(room).forEach((floorName) => {
      const parts = [room.name, floorName, room.fire_zone].filter(Boolean);
      options.push({
        roomId: room.id || "",
        roomName: room.name || "",
        floorName,
        fireZone: room.fire_zone || "",
        buildingName: room.building_name || "",
        label: parts.length ? parts.join(", ") : "Место установки",
      });
    });
  });

  return options;
}

function populateAddExtinguisherPlaceInput() {
  const placeInput = addExtinguisherFormFields.querySelector("[data-add-ext-place]");
  const placeList = addExtinguisherFormFields.querySelector("[data-add-ext-place-list]");

  if (!placeInput || !placeList) {
    return;
  }

  const currentValue = placeInput.value;
  const options = getAddExtinguisherPlaceOptions();
  placeList.innerHTML = "";

  options.forEach((optionData) => {
    const option = document.createElement("option");
    option.value = optionData.label;
    option.dataset.roomId = optionData.roomId;
    option.dataset.roomName = optionData.roomName;
    option.dataset.floorName = optionData.floorName;
    option.dataset.fireZone = optionData.fireZone;
    option.dataset.buildingName = optionData.buildingName;
    placeList.append(option);
  });

  if (currentValue) {
    placeInput.value = currentValue;
  }
}

function renderAddExtinguisherDetailsForm() {
    window.FireViews.addExtinguisher(addExtinguisherFormFields);
    photoUpload = addExtinguisherFormFields.querySelector('#photoUpload');
    uploadPhotoButton = addExtinguisherFormFields.querySelector('#uploadPhotoButton');
    bindPhotoCollection(photoUpload, uploadPhotoButton);
    populateAddExtinguisherPlaceInput();
  }

function getAddExtinguisherDetails() {
  const placeInput = addExtinguisherFormFields.querySelector("[data-add-ext-place]");
  const placeList = addExtinguisherFormFields.querySelector("[data-add-ext-place-list]");
  const place = placeInput?.value.trim() || "";
  const selectedPlace = Array.from(placeList?.options || []).find((option) => option.value === place) || null;
  const assignedNumber = addExtinguisherFormFields.querySelector("[data-add-ext-assigned-number]")?.value.trim() || "";
  const name = addExtinguisherFormFields.querySelector("[data-add-ext-name]")?.value.trim() || "";

  return {
    roomId: selectedPlace?.dataset.roomId || "",
    roomName: selectedPlace?.dataset.roomName || "",
    floorName: selectedPlace?.dataset.floorName || "",
    fireZone: selectedPlace?.dataset.fireZone || "",
    buildingName: selectedPlace?.dataset.buildingName || "",
    place,
    manualPlace: selectedPlace ? "" : place,
    exactPlace: addExtinguisherFormFields.querySelector("[data-add-ext-exact-place]")?.value.trim() || "",
    number: assignedNumber,
    assignedNumber,
    name,
    typeMark: name,
    placementDate: addExtinguisherFormFields.querySelector("[data-add-ext-placement-date]")?.value.trim() || "",
    manufacturer: addExtinguisherFormFields.querySelector("[data-add-ext-manufacturer]")?.value.trim() || "",
    releaseDate: addExtinguisherFormFields.querySelector("[data-add-ext-release-date]")?.value.trim() || "",
    manufactureDate: addExtinguisherFormFields.querySelector("[data-add-ext-release-date]")?.value.trim() || "",
    factoryNumber: addExtinguisherFormFields.querySelector("[data-add-ext-factory-number]")?.value.trim() || "",
    nextRechargeDate: addExtinguisherFormFields.querySelector("[data-add-ext-next-recharge-date]")?.value.trim() || "",
    serviceLife: addExtinguisherFormFields.querySelector("[data-add-ext-service-life]")?.value.trim() || "",
    responsiblePerson: addExtinguisherFormFields.querySelector("[data-add-ext-responsible-person]")?.value.trim() || "",
    otvMark: addExtinguisherFormFields.querySelector("[data-add-ext-otv-mark]")?.value.trim() || "",
    mass: addExtinguisherFormFields.querySelector("[data-add-ext-mass]")?.value.trim() || "",
    checkType: addExtinguisherFormFields.querySelector("[data-add-ext-check-type]")?.value || inspectionTypeSelect.value,
    result: addExtinguisherFormFields.querySelector("[data-add-ext-result]")?.value || "Годный к эксплуатации",
  };
}

function getFloorLabel(index) {
  return `${index} этаж`;
}

function isFloorCountValue(value) {
  const rawValue = String(value || "").trim();
  const numericValue = Number(rawValue.replace(/[^\d]/g, ""));

  return /^\d+\s*(?:этаж(?:а|ей)?|эт\.?)?$/i.test(rawValue) && numericValue > 0;
}

function getExpandedRoomFloors(room) {
  const rawValue = String(room.floor_name || "").trim();

  if (!rawValue) {
    return [""];
  }

  if (!isFloorCountValue(rawValue)) {
    return [rawValue];
  }

  const maxFloorCount = Number(rawValue.replace(/[^\d]/g, ""));
  return Array.from({ length: maxFloorCount }, (_, index) => getFloorLabel(index + 1));
}

function getFloorOptions(rooms) {
  const values = [];
  let maxFloorCount = 0;

  rooms.forEach((room) => {
    const rawValue = String(room.floor_name || "").trim();

    if (!rawValue) {
      return;
    }

    const numericValue = Number(rawValue.replace(/[^\d]/g, ""));

    if (isFloorCountValue(rawValue)) {
      maxFloorCount = Math.max(maxFloorCount, numericValue);
      return;
    }

    if (!values.includes(rawValue)) {
      values.push(rawValue);
    }
  });

  for (let floor = 1; floor <= maxFloorCount; floor += 1) {
    const label = getFloorLabel(floor);

    if (!values.includes(label)) {
      values.push(label);
    }
  }

  return values.map((value) => ({ id: value, value }));
}

function syncObjectForms() {
  const isContractorExtinguisher = addExtinguisherReturnTarget === "contractorInspection";
  const currentObject = isContractorExtinguisher
    ? (appState.contractor.currentObject || {})
    : (appState.currentObject || {});
  const rooms = currentObject.rooms || [];
  const extinguishers = currentObject.extinguishers || [];

  [addExtinguisherFormFields, addIssueScreen.querySelector(".extinguisher-form")].forEach((formElement) => {
    if (!formElement) {
      return;
    }

    setSelectOptions(
      formElement.querySelector("select[aria-label='Здание']"),
      "Здание",
      uniqueFormValues(rooms, "building_name"),
      (item) => item.value
    );
    setSelectOptions(
      formElement.querySelector("select[aria-label='Этаж']"),
      "Этаж",
      getFloorOptions(rooms),
      (item) => item.value
    );
    setSelectOptions(
      formElement.querySelector("select[aria-label='Помещение']"),
      "Помещение",
      rooms,
      (room) => room.name
    );
    setSelectOptions(
      formElement.querySelector("select[aria-label='Зона']"),
      "Зона",
      uniqueFormValues(rooms, "fire_zone"),
      (item) => item.value
    );
  });

  populateAddExtinguisherPlaceInput();

  setSelectOptions(
    addIssueScreen.querySelector("select[aria-label='Выбрать огнетушитель']"),
    "Весь объект",
    extinguishers,
    (extinguisher) => formatExtinguisherTitle(extinguisher)
  );
}

function showDashboard() {
  renderProfileSettings();
  syncDashboardMode();
  steps.forEach((section) => section.classList.remove("is-active"));
  successState.classList.remove("is-active");
  objectFlow.classList.remove("is-active");
  summaryScreen.classList.remove("is-active");
  menuScreen.classList.remove("is-active");
  accountScreen.classList.remove("is-active");
  objectsScreen.classList.remove("is-active");
  objectSummaryScreen.classList.remove("is-active");
  extinguisherDetailScreen.classList.remove("is-active");
  checkDetailScreen.classList.remove("is-active");
  addExtinguisherScreen.classList.remove("is-active");
  addIssueScreen.classList.remove("is-active");
  contractorObjectSelectScreen.classList.remove("is-active");
  contractorEmployeeSelectScreen.classList.remove("is-active");
  contractorInspectionScreen.classList.remove("is-active");
  authHeader.classList.add("is-hidden");
  authStepper.classList.add("is-hidden");
  form.classList.add("is-hidden");
  dashboardScreen.classList.add("is-active");
  menuButton.setAttribute("aria-expanded", "false");

  if (getAccountType() === "organization") {
    loadDashboard();
  } else {
    loadContractorDashboard();
  }
  window.dispatchEvent(new Event('fire:session-ready'));
}

function showSummary() {
  steps.forEach((section) => section.classList.remove("is-active"));
  successState.classList.remove("is-active");
  dashboardScreen.classList.remove("is-active");
  objectFlow.classList.remove("is-active");
  menuScreen.classList.remove("is-active");
  accountScreen.classList.remove("is-active");
  objectsScreen.classList.remove("is-active");
  objectSummaryScreen.classList.remove("is-active");
  extinguisherDetailScreen.classList.remove("is-active");
  checkDetailScreen.classList.remove("is-active");
  addExtinguisherScreen.classList.remove("is-active");
  addIssueScreen.classList.remove("is-active");
  contractorObjectSelectScreen.classList.remove("is-active");
  contractorEmployeeSelectScreen.classList.remove("is-active");
  contractorInspectionScreen.classList.remove("is-active");
  authHeader.classList.add("is-hidden");
  authStepper.classList.add("is-hidden");
  form.classList.add("is-hidden");
  summaryScreen.classList.add("is-active");
  menuButton.setAttribute("aria-expanded", "false");
  loadSummary();
}

function showObjectStep(step) {
  currentObjectStep = step;
  dashboardScreen.classList.remove("is-active");
  summaryScreen.classList.remove("is-active");
  menuScreen.classList.remove("is-active");
  accountScreen.classList.remove("is-active");
  objectsScreen.classList.remove("is-active");
  objectSummaryScreen.classList.remove("is-active");
  extinguisherDetailScreen.classList.remove("is-active");
  checkDetailScreen.classList.remove("is-active");
  addExtinguisherScreen.classList.remove("is-active");
  addIssueScreen.classList.remove("is-active");
  contractorObjectSelectScreen.classList.remove("is-active");
  contractorEmployeeSelectScreen.classList.remove("is-active");
  contractorInspectionScreen.classList.remove("is-active");
  objectFlow.classList.add("is-active");
  objectStepLabel.textContent = `Шаг ${step} из 3`;

  objectSteps.forEach((section) => {
    section.classList.toggle("is-active", Number(section.dataset.objectStep) === step);
  });
  menuButton.setAttribute("aria-expanded", "false");
}

function showMenu(returnView = "dashboard") {
  menuReturnView = returnView;

  if (window.matchMedia("(min-width: 900px)").matches) {
    menuButton.setAttribute("aria-expanded", "false");
    return;
  }

  dashboardScreen.classList.remove("is-active");
  summaryScreen.classList.remove("is-active");
  accountScreen.classList.remove("is-active");
  objectsScreen.classList.remove("is-active");
  objectSummaryScreen.classList.remove("is-active");
  extinguisherDetailScreen.classList.remove("is-active");
  checkDetailScreen.classList.remove("is-active");
  addExtinguisherScreen.classList.remove("is-active");
  addIssueScreen.classList.remove("is-active");
  contractorObjectSelectScreen.classList.remove("is-active");
  contractorEmployeeSelectScreen.classList.remove("is-active");
  contractorInspectionScreen.classList.remove("is-active");
  objectFlow.classList.remove("is-active");
  menuScreen.classList.add("is-active");
  menuButton.setAttribute("aria-expanded", "true");
}

function closeMenu() {
  if (menuReturnView === "object") {
    showObjectStep(currentObjectStep);
    return;
  }

  if (menuReturnView === "objects") {
    showObjects();
    return;
  }

  if (menuReturnView === "summaryOverview") {
    showSummary();
    return;
  }

  if (menuReturnView === "account") {
    showAccount();
    return;
  }

  if (menuReturnView === "summary") {
    showObjectSummary();
    return;
  }

  if (menuReturnView === "extinguisherDetail") {
    showExtinguisherDetail();
    return;
  }

  if (menuReturnView === "check") {
    showCheckDetail();
    return;
  }

  if (menuReturnView === "extinguisher") {
    showAddExtinguisher();
    return;
  }

  if (menuReturnView === "issue") {
    showAddIssue();
    return;
  }

  if (menuReturnView === "contractorObjectSelect") {
    showContractorObjectSelect();
    return;
  }

  if (menuReturnView === "contractorEmployeeSelect") {
    showContractorEmployeeSelect(inspectionEmployeeNextTarget);
    return;
  }

  if (menuReturnView === "contractorInspection") {
    showContractorInspection();
    return;
  }

  showDashboard();
}

function showObjects() {
  if (getAccountType() === "contractor") {
    showDashboard();
    return;
  }

  syncObjectsMode();
  dashboardScreen.classList.remove("is-active");
  summaryScreen.classList.remove("is-active");
  menuScreen.classList.remove("is-active");
  accountScreen.classList.remove("is-active");
  objectFlow.classList.remove("is-active");
  objectSummaryScreen.classList.remove("is-active");
  extinguisherDetailScreen.classList.remove("is-active");
  checkDetailScreen.classList.remove("is-active");
  addExtinguisherScreen.classList.remove("is-active");
  addIssueScreen.classList.remove("is-active");
  contractorObjectSelectScreen.classList.remove("is-active");
  contractorEmployeeSelectScreen.classList.remove("is-active");
  contractorInspectionScreen.classList.remove("is-active");
  objectsScreen.classList.add("is-active");
  menuButton.setAttribute("aria-expanded", "false");

  if (getAccountType() === "organization") {
    loadObjects();
  } else {
    loadContractorObjects();
  }
}

function showAccount() {
  renderProfileSettings();
  syncAccountMode();
  const security = document.querySelector('#accountSecurity');
  security.classList.toggle('is-hidden', useDemoAccess || !appState.currentUser?.email);
  const changedAt = appState.currentUser?.passwordChangedAt;
  document.querySelector('#passwordChangedAt').textContent = changedAt
    ? 'Последнее изменение: ' + new Date(changedAt.replace(' ', 'T') + 'Z').toLocaleString('ru-RU')
    : 'Пароль ещё не задан';
  dashboardScreen.classList.remove("is-active");
  summaryScreen.classList.remove("is-active");
  menuScreen.classList.remove("is-active");
  objectsScreen.classList.remove("is-active");
  objectSummaryScreen.classList.remove("is-active");
  extinguisherDetailScreen.classList.remove("is-active");
  checkDetailScreen.classList.remove("is-active");
  addExtinguisherScreen.classList.remove("is-active");
  addIssueScreen.classList.remove("is-active");
  contractorObjectSelectScreen.classList.remove("is-active");
  contractorEmployeeSelectScreen.classList.remove("is-active");
  contractorInspectionScreen.classList.remove("is-active");
  objectFlow.classList.remove("is-active");
  accountScreen.classList.add("is-active");
  menuButton.setAttribute("aria-expanded", "false");

  if (getAccountType() === "organization") {
    loadAccount();
  } else {
    loadContractorAccount();
  }
}

function showObjectSummary() {
  dashboardScreen.classList.remove("is-active");
  summaryScreen.classList.remove("is-active");
  menuScreen.classList.remove("is-active");
  accountScreen.classList.remove("is-active");
  objectsScreen.classList.remove("is-active");
  extinguisherDetailScreen.classList.remove("is-active");
  checkDetailScreen.classList.remove("is-active");
  addExtinguisherScreen.classList.remove("is-active");
  addIssueScreen.classList.remove("is-active");
  contractorObjectSelectScreen.classList.remove("is-active");
  contractorEmployeeSelectScreen.classList.remove("is-active");
  contractorInspectionScreen.classList.remove("is-active");
  objectFlow.classList.remove("is-active");
  objectSummaryScreen.classList.add("is-active");
  window.dispatchEvent(new Event('fire:qr-context'));
}

function showExtinguisherDetail() {
  dashboardScreen.classList.remove("is-active");
  summaryScreen.classList.remove("is-active");
  menuScreen.classList.remove("is-active");
  accountScreen.classList.remove("is-active");
  objectsScreen.classList.remove("is-active");
  objectSummaryScreen.classList.remove("is-active");
  checkDetailScreen.classList.remove("is-active");
  addExtinguisherScreen.classList.remove("is-active");
  addIssueScreen.classList.remove("is-active");
  contractorObjectSelectScreen.classList.remove("is-active");
  contractorEmployeeSelectScreen.classList.remove("is-active");
  contractorInspectionScreen.classList.remove("is-active");
  objectFlow.classList.remove("is-active");
  extinguisherDetailScreen.classList.add("is-active");
}

function setCheckDetail() {
  appState.currentInspection = null;
  checkDetailTitle.textContent = "Проверка";
  checkDetailList.innerHTML = "";
  checkDetailList.append(createEmptyState("Детали проверки пока не заполнены", "После отчета подрядчика здесь появятся замечания и результаты."));
  downloadReportExcelButton.classList.add("is-hidden");
  downloadReportPdfButton.classList.add("is-hidden");
}

function showCheckDetail(type = null) {
  if (type) {
    setCheckDetail(type);
  }
  dashboardScreen.classList.remove("is-active");
  summaryScreen.classList.remove("is-active");
  menuScreen.classList.remove("is-active");
  accountScreen.classList.remove("is-active");
  objectsScreen.classList.remove("is-active");
  objectSummaryScreen.classList.remove("is-active");
  extinguisherDetailScreen.classList.remove("is-active");
  addExtinguisherScreen.classList.remove("is-active");
  addIssueScreen.classList.remove("is-active");
  contractorObjectSelectScreen.classList.remove("is-active");
  contractorEmployeeSelectScreen.classList.remove("is-active");
  contractorInspectionScreen.classList.remove("is-active");
  objectFlow.classList.remove("is-active");
  checkDetailScreen.classList.add("is-active");
}

function showAddExtinguisher() {
  dashboardScreen.classList.remove("is-active");
  summaryScreen.classList.remove("is-active");
  menuScreen.classList.remove("is-active");
  accountScreen.classList.remove("is-active");
  objectsScreen.classList.remove("is-active");
  objectSummaryScreen.classList.remove("is-active");
  extinguisherDetailScreen.classList.remove("is-active");
  checkDetailScreen.classList.remove("is-active");
  objectFlow.classList.remove("is-active");
  addIssueScreen.classList.remove("is-active");
  contractorObjectSelectScreen.classList.remove("is-active");
  contractorEmployeeSelectScreen.classList.remove("is-active");
  contractorInspectionScreen.classList.remove("is-active");
  addExtinguisherScreen.classList.add("is-active");
}

function showAddIssue() {
  dashboardScreen.classList.remove("is-active");
  summaryScreen.classList.remove("is-active");
  menuScreen.classList.remove("is-active");
  accountScreen.classList.remove("is-active");
  objectsScreen.classList.remove("is-active");
  objectSummaryScreen.classList.remove("is-active");
  extinguisherDetailScreen.classList.remove("is-active");
  checkDetailScreen.classList.remove("is-active");
  objectFlow.classList.remove("is-active");
  addExtinguisherScreen.classList.remove("is-active");
  contractorObjectSelectScreen.classList.remove("is-active");
  contractorEmployeeSelectScreen.classList.remove("is-active");
  contractorInspectionScreen.classList.remove("is-active");
  addIssueScreen.classList.add("is-active");
}

function showContractorObjectSelect() {
  dashboardScreen.classList.remove("is-active");
  summaryScreen.classList.remove("is-active");
  menuScreen.classList.remove("is-active");
  accountScreen.classList.remove("is-active");
  objectsScreen.classList.remove("is-active");
  objectSummaryScreen.classList.remove("is-active");
  extinguisherDetailScreen.classList.remove("is-active");
  checkDetailScreen.classList.remove("is-active");
  objectFlow.classList.remove("is-active");
  addExtinguisherScreen.classList.remove("is-active");
  addIssueScreen.classList.remove("is-active");
  contractorEmployeeSelectScreen.classList.remove("is-active");
  contractorInspectionScreen.classList.remove("is-active");
  contractorObjectSelectScreen.classList.add("is-active");
  loadContractorObjectSelect();
}

function showContractorEmployeeSelect(nextTarget = "objectSelect") {
  inspectionEmployeeNextTarget = nextTarget;
  const object = nextTarget === "inspection" ? appState.contractor.currentObject?.object : null;
  const heading = contractorEmployeeSelectScreen.querySelector("[data-ci-object]");
  heading.hidden = !object?.name;
  heading.querySelector("[data-ci-name]").textContent = object?.name || "";
  const address = heading.querySelector("[data-ci-address]");
  address.textContent = object?.address || "";
  address.hidden = !address.textContent;
  document.querySelector("#contractorEmployeeSelectTitle").textContent =
    object && appState.contractor.inspectionDrafts[appState.contractor.currentObjectId] ? "Проверка в работе" : "Новая проверка";
  dashboardScreen.classList.remove("is-active");
  summaryScreen.classList.remove("is-active");
  menuScreen.classList.remove("is-active");
  accountScreen.classList.remove("is-active");
  objectsScreen.classList.remove("is-active");
  objectSummaryScreen.classList.remove("is-active");
  extinguisherDetailScreen.classList.remove("is-active");
  checkDetailScreen.classList.remove("is-active");
  objectFlow.classList.remove("is-active");
  addExtinguisherScreen.classList.remove("is-active");
  addIssueScreen.classList.remove("is-active");
  contractorObjectSelectScreen.classList.remove("is-active");
  contractorEmployeeSelectScreen.classList.remove("is-active");
  contractorInspectionScreen.classList.remove("is-active");
  contractorEmployeeSelectScreen.classList.add("is-active");
}

function showContractorInspection() {
  dashboardScreen.classList.remove("is-active");
  summaryScreen.classList.remove("is-active");
  menuScreen.classList.remove("is-active");
  accountScreen.classList.remove("is-active");
  objectsScreen.classList.remove("is-active");
  objectSummaryScreen.classList.remove("is-active");
  extinguisherDetailScreen.classList.remove("is-active");
  checkDetailScreen.classList.remove("is-active");
  objectFlow.classList.remove("is-active");
  addExtinguisherScreen.classList.remove("is-active");
  addIssueScreen.classList.remove("is-active");
  contractorObjectSelectScreen.classList.remove("is-active");
  contractorEmployeeSelectScreen.classList.remove("is-active");
  if (!inspectionList.querySelector(".inspection-card, .empty-state")) {
    renderContractorInspectionList();
  }
  contractorInspectionTitle.textContent = getInspectionTitle({ inspectionType: inspectionTypeSelect.value });
  contractorInspectionScreen.classList.add("is-active");
  const object = appState.contractor.currentObject?.object;
  contractorInspectionScreen.querySelector("[data-ci-name]").textContent = object?.name || "Объект";
  contractorInspectionScreen.querySelector("[data-ci-employee]").textContent =
    inspectionEmployeeSelect.value ? "Проверяет: " + inspectionEmployeeSelect.value : "";
  updateInspectionProgress();
}

// Track the same checked flag that is used when submitting a completed inspection.
function updateInspectionProgress() {
  const count = inspectionList.querySelectorAll(".inspection-card").length;
  const checked = inspectionList.querySelectorAll('.inspection-card[data-checked="true"]').length;
  contractorInspectionScreen.querySelector("[data-ci-count]").textContent = checked + " из " + count;
  const meter = contractorInspectionScreen.querySelector("[data-ci-meter]");
  meter.max = Math.max(1, count);
  meter.value = checked;
  contractorInspectionScreen.querySelector("[data-ci-finish-note]").textContent = !count
    ? "Добавьте огнетушитель, чтобы начать проверку."
    : checked === count
      ? "Все карточки сохранены. После завершения можно скачать отчёт."
      : "Если завершить сейчас, проверка останется в работе. Для отчёта сохраните все карточки.";
}

new MutationObserver(records => {
  if (contractorInspectionScreen.classList.contains("is-active")
      && records.some(record => record.target === inspectionList || record.attributeName === "data-checked")) {
    updateInspectionProgress();
  }
}).observe(inspectionList, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-checked"] });

function setSummaryTab(tabName) {
  document.querySelectorAll("[data-summary-tab]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.summaryTab === tabName);
  });

  document.querySelectorAll("[data-summary-panel]").forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.summaryPanel === tabName);
  });
  objectSummaryScreen.querySelector('.summary-actions')?.classList.toggle('is-hidden', tabName === 'employees');
}

function getActiveSummaryTab() {
  return document.querySelector("[data-summary-tab].is-active")?.dataset.summaryTab || "structure";
}

function openAddExtinguisher(returnTarget = "summary") {
  addExtinguisherReturnTarget = returnTarget;
  summaryReturnTab = getActiveSummaryTab();
  renderAddExtinguisherDetailsForm();
  syncObjectForms();
  showAddExtinguisher();
}

function openAddIssue() {
  summaryReturnTab = getActiveSummaryTab();
  syncObjectForms();
  showAddIssue();
}

function returnToSummaryWithSnackbar(message) {
  showObjectSummary();
  setSummaryTab(summaryReturnTab);
  showSnackbar(message);
}

function returnFromAddExtinguisher(message) {
  if (addExtinguisherReturnTarget === "contractorInspection") {
    const newCard = addContractorInspectionCard();
    showContractorInspection();
    requestAnimationFrame(() => {
      newCard?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    showSnackbar(message);
    return;
  }

  returnToSummaryWithSnackbar(message);
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "\"": "&quot;",
      "'": "&#039;",
    };

    return entities[character];
  });
}

function showModal(title, message) {
  inspectionModalTitle.textContent = title;
  inspectionModalText.textContent = message;
  inspectionModal.classList.add("is-visible");
  inspectionModal.setAttribute("aria-hidden", "false");
}

function showSnackbar(message) {
  window.clearTimeout(snackbarTimer);
  snackbar.textContent = message;
  snackbar.classList.add("is-visible");

  snackbarTimer = window.setTimeout(() => {
    snackbar.classList.remove("is-visible");
  }, 2600);
}

function showInspectionModal() {
  showModal("Проверка запрошена", "Мы свяжемся с вами, чтобы согласовать дату и детали проверки.");
}

function hideInspectionModal() {
  inspectionModal.classList.remove("is-visible");
  inspectionModal.setAttribute("aria-hidden", "true");
}

function showDecommissionModal(button) {
  pendingDecommissionButton = button;
  decommissionModal.classList.add("is-visible");
  decommissionModal.setAttribute("aria-hidden", "false");
}

function hideDecommissionModal() {
  decommissionModal.classList.remove("is-visible");
  decommissionModal.setAttribute("aria-hidden", "true");
}

function showDeleteObjectModal() {
  if (getAccountType() !== "organization") {
    showSnackbar("Удалить объект может только организация");
    return;
  }

  const objectName = appState.currentObject?.object?.name || "этот объект";
  deleteObjectModalText.textContent = `Вы действительно хотите удалить объект «${objectName}»? Все огнетушители, проверки, неисправности и история объекта будут удалены без возможности восстановления.`;
  deleteObjectModal.classList.add("is-visible");
  deleteObjectModal.setAttribute("aria-hidden", "false");
}

function hideDeleteObjectModal() {
  deleteObjectModal.classList.remove("is-visible");
  deleteObjectModal.setAttribute("aria-hidden", "true");
}

function createLocationRow(roomNumber, value = "", extinguisherCount = "") {
  const row = document.createElement("div");
  row.className = "location-row";
  row.innerHTML = `
    <div class="location-row-fields">
      <input type="text" placeholder="Например: у выхода" aria-label="Место расположения огнетушителей ${roomNumber}" data-location-input />
      <input type="number" min="0" step="1" placeholder="Кол-во" aria-label="Количество огнетушителей в месте ${roomNumber}" data-location-count />
    </div>
    <button type="button" class="location-remove-button" data-remove-location aria-label="Удалить место расположения">&times;</button>
  `;
  row.querySelector("[data-location-input]").value = value;
  row.querySelector("[data-location-count]").value = extinguisherCount;
  return row;
}

function refreshLocationRemoveButtons(roomBlock) {
  const rows = Array.from(roomBlock.querySelectorAll(".location-row"));
  rows.forEach((row) => {
    const removeButton = row.querySelector("[data-remove-location]");
    removeButton.disabled = rows.length === 1;
  });
}

function addLocationRow(roomBlock, roomNumber, value = "", extinguisherCount = "") {
  const list = roomBlock.querySelector("[data-location-list]");
  list.append(createLocationRow(roomNumber, value, extinguisherCount));
  refreshLocationRemoveButtons(roomBlock);
}

function createRoomBlock(number) {
  const block = document.createElement("div");
  block.className = "room-block";
  block.innerHTML = `
    <p class="room-title">Помещение ${number}</p>
    <div class="object-fields">
      <input type="text" placeholder="Название помещение" aria-label="Название помещение ${number}" data-room-name />
      <input type="text" placeholder="Количество этажей" aria-label="Количество этажей помещения ${number}" inputmode="numeric" data-room-floor />
      <div class="location-builder">
        <div class="location-builder-head">
          <span>Места установки и количество огнетушителей</span>
          <button type="button" class="location-add-button" data-add-location>+ Добавить</button>
        </div>
        <div class="location-list" data-location-list></div>
      </div>
    </div>
  `;

  addLocationRow(block, number);

  block.querySelector("[data-add-location]").addEventListener("click", () => {
    addLocationRow(block, number);
    block.querySelector(".location-row:last-child input")?.focus();
  });

  block.querySelector("[data-location-list]").addEventListener("click", (event) => {
    const removeButton = event.target.closest("[data-remove-location]");

    if (!removeButton || removeButton.disabled) {
      return;
    }

    removeButton.closest(".location-row")?.remove();
    refreshLocationRemoveButtons(block);
  });

  return block;
}

function createEmployeeCard(name, email) {
  const card = document.createElement("div");
  card.className = "employee-card";
  card.innerHTML = `
    <span class="employee-info">
      <strong>${escapeHtml(name)}</strong>
      <span>${escapeHtml(email)}</span>
    </span>
    <button type="button" class="document-action is-danger" data-remove-employee>Удалить</button>
  `;

  return card;
}

function resetClientForm() {
  clientName.value = "";
  document.querySelector('#clientEmail').value = '';
  document.querySelectorAll('#inviteObjectList input:checked').forEach((input) => { input.checked = false; });
  contractorPlanList.innerHTML = "";
  addContractorPlanRow();
  clientForm.querySelectorAll(".document-grid").forEach((grid) => {
    grid.innerHTML = "";
  });
}

function refreshInviteObjectOptions() {
  const list = document.querySelector('#inviteObjectList');
  const selected = new Set(Array.from(list.querySelectorAll('input:checked'), input => input.value));
  list.replaceChildren();
  const objects = appState.account.objects || [];
  objects.forEach((object) => {
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'checkbox'; input.value = String(object.id); input.checked = selected.has(String(object.id));
    label.append(input, document.createTextNode(object.name + (objects.some(other => other.id !== object.id && other.name === object.name) ? ` · №${object.id}` : '')));
    list.append(label);
  });
}

function refreshContractorPlanOptions() {
  const objects = appState.account.objects || [];

  contractorPlanList.querySelectorAll("[data-contractor-plan-object]").forEach((select) => {
    const currentValue = select.value;
    select.innerHTML = '<option value="">Выберите объект</option>';
    objects.forEach((object) => {
      const option = document.createElement("option");
      option.value = object.id;
      option.textContent = object.name + (objects.some(other => other.id !== object.id && other.name === object.name) ? ` · №${object.id}` : '');
      select.append(option);
    });
    select.value = currentValue;
  });
}

function addContractorPlanRow() {
  const row = document.createElement("div");
  row.className = "contractor-plan-row";
  row.innerHTML = `
    <select aria-label="Объект плановой проверки" data-contractor-plan-object></select>
    <input type="date" aria-label="Дата плановой проверки" data-contractor-plan-date />
    <button type="button" class="document-action is-danger" data-remove-contractor-plan>Удалить</button>
  `;
  contractorPlanList.append(row);
  refreshContractorPlanOptions();
}

function collectContractorPlans() {
  return Array.from(contractorPlanList.querySelectorAll(".contractor-plan-row"))
    .map((row) => ({
      objectId: row.querySelector("[data-contractor-plan-object]")?.value || "",
      date: row.querySelector("[data-contractor-plan-date]")?.value || "",
    }))
    .filter((item) => item.objectId && item.date);
}

function createClientCard(name, documents) {
  const card = document.createElement("div");
  card.className = "client-card";
  const docsMarkup = documents.length
    ? documents.map((documentName) => `<span>${escapeHtml(documentName)}</span>`).join("")
    : "<span>Документы не загружены</span>";

  card.innerHTML = `
    <span class="employee-info">
      <strong>${escapeHtml(name)}</strong>
      <span>${documents.length} документа</span>
      <span class="client-documents">${docsMarkup}</span>
    </span>
    <button type="button" class="document-action is-danger" data-remove-client>Удалить</button>
  `;

  card.querySelector("[data-remove-client]").addEventListener("click", () => {
    card.remove();
    showSnackbar("Клиент удален");
  });

  return card;
}

function addRoom() {
  roomCount += 1;
  roomsList.append(createRoomBlock(roomCount));
  showObjectStep(3);
}

document.querySelectorAll("[data-next]").forEach((button) => {
  button.addEventListener("click", async () => {
    if (currentStep === 1 && getAccountType() === "inspector") {
      location.assign(new URL("inspector", document.baseURI).href);
      return;
    }
    if (useDemoAccess) {
      startDemoAccess();
      return;
    }

    if (!useMockFlow && currentStep === 2 && !validateStepTwo()) {
      return;
    }

    if (!useMockFlow && currentStep === 2) {
      button.disabled = true;

      try {
        if (authMode === 'login') {
          await authPost('/auth/login', { email: authEmail(), role: getAccountType(), password: document.querySelector('#loginPassword').value });
          await restoreSession();
          button.disabled = false;
          return;
        }
        await requestAuthCode();
        showSnackbar("Код отправлен на email");
      } catch (error) {
        showSnackbar(error.message);
        button.disabled = false;
        return;
      }

      button.disabled = false;
    }

    showStep(Math.min(currentStep + 1, 3));

    if (currentStep === 3) {
      codeInputs[0].focus();
    }
  });
});

document.addEventListener("click", (event) => {
  if (!document.body.classList.contains("demo-theme")) return;
  const target = event.target instanceof Element ? event.target.closest("#registrationForm [data-prev], #authRoleBack, #registrationForm .role-card") : null;
  if (!target) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  if (target.matches(".role-card")) {
    const input = target.querySelector('input[name="accountType"]');
    if (input) { input.checked = true; syncFormMode(); }
  } else if (target.id === "authRoleBack") {
    authMode = "choice";
    syncFormMode();
    showStep(0);
  } else {
    showStep(Math.max(currentStep - 1, 1));
  }
}, true);

document.querySelectorAll("[data-prev]").forEach((button) => {
  button.addEventListener("click", () => {
    showStep(Math.max(currentStep - 1, 1));
  });
});
document.querySelector('#authRoleBack')?.addEventListener('click', () => {
  authMode = 'choice';
  syncFormMode();
  showStep(0);
});

accountTypeInputs.forEach((input) => {
  input.addEventListener("change", syncFormMode);
});

roleCards.forEach((card) => {
  card.addEventListener("click", (event) => {
    if (!useDemoAccess) {
      event.preventDefault();
      const input = card.querySelector("input[name=\"accountType\"]");
      if (input) {
        input.checked = true;
        input.dispatchEvent(new Event("change", { bubbles: true }));
      }
      return;
    }

    const input = card.querySelector("input[name='accountType']");

    if (input) {
      setAccountType(input.value);
      startDemoAccess(input.value);
    }
  });
});

if (demoEnterButton) {
  demoEnterButton.addEventListener("click", () => {
    startDemoAccess();
  });
}

function chooseAuthMode(mode) {
  authMode = mode;
  form.reset();
  setCodeError(false);
  codeInputs.forEach((input) => {
    input.value = "";
  });
  syncFormMode();
  showStep(1);
}
authChooseLogin?.addEventListener('click', () => chooseAuthMode('login'));
authChooseRegistration?.addEventListener('click', () => chooseAuthMode('registration'));
for (const button of [authChooseLogin, authChooseRegistration]) {
  if (button) button.disabled = false;
}

const employeeLoginDialog = document.querySelector("#employeeLoginDialog");
document.querySelectorAll('[data-employee-login-entry]').forEach(button => button.addEventListener('click', () => employeeLoginDialog.showModal()));
employeeLoginDialog?.querySelector("[data-employee-login-cancel]")?.addEventListener("click", () => employeeLoginDialog.close());
document.querySelector("#employeeLoginForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const submit = form.querySelector('button[type="submit"]');
  const error = form.querySelector('[data-employee-login-error]');
  submit.disabled = true;
  error.classList.add('is-hidden');
  try {
    const data = Object.fromEntries(new FormData(form));
    await apiRequest('/auth/employee-login.php', { method: 'POST', body: JSON.stringify(data) });
    location.reload();
  } catch (cause) {
    error.textContent = cause.message || 'Не удалось войти.';
    error.classList.remove('is-hidden');
  } finally {
    submit.disabled = false;
  }
});

codeInputs.forEach((input, index) => {
  input.addEventListener("input", () => {
    input.value = input.value.replace(/\D/g, "").slice(0, 1);
    setCodeError(false);

    if (input.value && codeInputs[index + 1]) {
      codeInputs[index + 1].focus();
    }
  });

  input.addEventListener("keydown", (event) => {
    if (event.key === "Backspace" && !input.value && codeInputs[index - 1]) {
      codeInputs[index - 1].focus();
    }
  });

  input.addEventListener("paste", (event) => {
    event.preventDefault();
    const digits = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, codeInputs.length);

    digits.split("").forEach((digit, digitIndex) => {
      codeInputs[digitIndex].value = digit;
    });

    const nextIndex = Math.min(digits.length, codeInputs.length - 1);
    codeInputs[nextIndex].focus();
  });
});

if (resendCodeButton) {
  resendCodeButton.addEventListener("click", async () => {
    resendCodeButton.disabled = true;

    try {
      await requestAuthCode();
      showSnackbar("Новый код отправлен на email");
    } catch (error) {
      showSnackbar(error.message);
      resendCodeButton.disabled = false;
    }
  });
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (currentStep === 2) {
    emailStepButton.click();
    return;
  }
  if (currentStep !== 3) return;

  if (!useMockFlow && getCode().length !== codeInputs.length) {
    setCodeError(true);
    codeInputs.find((input) => !input.value)?.focus();
    return;
  }

  if (!useMockFlow) {
    const submitButton = form.querySelector('button[type="submit"]');
    submitButton.disabled = true;

    try {
      await authPost('/auth/verify-code.php', { email: authEmail(), code: getCode() });
      submitButton.disabled = false;
      resetToken = '';
      openPasswordForm();
      return;
    } catch (error) {
      setCodeError(true);
      showSnackbar(error.message);
      submitButton.disabled = false;
      return;
    }

    submitButton.disabled = false;
  }

  showDashboard();
});

function resetToRegistration() {
  authMode = useDemoAccess ? 'registration' : 'choice';
  form.reset();
  codeInputs.forEach((input) => {
    input.value = "";
  });
  setCodeError(false);
  syncFormMode();
  summaryScreen.classList.remove("is-active");
  objectFlow.classList.remove("is-active");
  objectsScreen.classList.remove("is-active");
  accountScreen.classList.remove("is-active");
  objectSummaryScreen.classList.remove("is-active");
  extinguisherDetailScreen.classList.remove("is-active");
  checkDetailScreen.classList.remove("is-active");
  addExtinguisherScreen.classList.remove("is-active");
  addIssueScreen.classList.remove("is-active");
  contractorObjectSelectScreen.classList.remove("is-active");
  contractorEmployeeSelectScreen.classList.remove("is-active");
  contractorInspectionScreen.classList.remove("is-active");
  menuScreen.classList.remove("is-active");
  showStep(useDemoAccess ? 1 : 0);
  syncFormMode();
}

restartButton.addEventListener("click", () => {
  resetToRegistration();
});

menuButton.addEventListener("click", () => {
  showMenu("dashboard");
});

objectMenuButton.addEventListener("click", () => {
  showMenu("object");
});

accountMenuButton.addEventListener("click", () => {
  showMenu("account");
});

objectsMenuButton.addEventListener("click", () => {
  showMenu("objects");
});

summaryOverviewMenuButton.addEventListener("click", () => {
  showMenu("summaryOverview");
});

summaryMenuButton.addEventListener("click", () => {
  showMenu("summary");
});

extinguisherDetailMenuButton.addEventListener("click", () => {
  showMenu("extinguisherDetail");
});

checkMenuButton.addEventListener("click", () => {
  showMenu("check");
});

extinguisherMenuButton.addEventListener("click", () => {
  showMenu("extinguisher");
});

issueMenuButton.addEventListener("click", () => {
  showMenu("issue");
});

contractorObjectSelectMenuButton.addEventListener("click", () => {
  showMenu("contractorObjectSelect");
});

contractorEmployeeSelectMenuButton.addEventListener("click", () => {
  showMenu("contractorEmployeeSelect");
});

contractorInspectionMenuButton.addEventListener("click", () => {
  showMenu("contractorInspection");
});

summaryOverviewBackButton.addEventListener("click", () => {
  showDashboard();
});

accountBackButton.addEventListener("click", () => {
  showDashboard();
});

objectsBackButton.addEventListener("click", () => {
  showDashboard();
});

summaryBackButton.addEventListener("click", () => {
  if (objectSummaryScreen.classList.contains("is-editing")) {
    setObjectEditMode(false);
    return;
  }

  if (getAccountType() === "contractor") {
    showDashboard();
    return;
  }

  showObjects();
});

checkBackButton.addEventListener("click", () => {
  if (checkDetailReturnView === "contractorDashboard" || checkDetailReturnView === "dashboard") {
    showDashboard();
    return;
  }

  showObjectSummary();
  setSummaryTab("checks");
});

extinguisherDetailBackButton.addEventListener("click", () => {
  showObjectSummary();
  setSummaryTab("structure");
});

downloadExtinguisherHistoryPdfButton.addEventListener("click", () => {
  downloadExtinguisherHistoryPdf();
});

downloadReportExcelButton.addEventListener("click", () => {
  downloadInspectionReportExcel(getActiveInspectionReport(false));
});

downloadReportPdfButton.addEventListener("click", () => {
  downloadInspectionReportPdf(getActiveInspectionReport(false));
});

downloadObjectExcelButton.addEventListener("click", () => {
  downloadObjectReportExcel();
});

downloadObjectPdfButton.addEventListener("click", () => {
  downloadObjectReportPdf();
});

inspectionTypeSelect.addEventListener("change", () => {
  contractorInspectionTitle.textContent = getInspectionTitle({ inspectionType: inspectionTypeSelect.value });

  if (!appState.contractor.currentObjectId || !inspectionList.querySelector(".inspection-card")) {
    return;
  }

  saveCurrentContractorInspectionDraft().catch((error) => {
    showSnackbar(error.message);
  });
});

extinguisherBackButton.addEventListener("click", () => {
  if (addExtinguisherReturnTarget === "contractorInspection") {
    showContractorInspection();
    return;
  }

  showObjectSummary();
  setSummaryTab(summaryReturnTab);
});

issueBackButton.addEventListener("click", () => {
  showObjectSummary();
  setSummaryTab(summaryReturnTab);
});

contractorObjectSelectBackButton.addEventListener("click", () => {
  showDashboard();
});

contractorEmployeeSelectBackButton.addEventListener("click", () => {
  if (inspectionEmployeeNextTarget === "inspection") {
    showObjects();
    return;
  }

  showDashboard();
});

contractorInspectionBackButton.addEventListener("click", () => {
  showContractorObjectSelect();
});

closeMenuButton.addEventListener("click", () => {
  closeMenu();
});

menuBackButton.addEventListener("click", () => {
  closeMenu();
});

document.querySelector("[data-menu-dashboard]").addEventListener("click", () => {
  showDashboard();
});

menuSummaryButton.addEventListener("click", () => {
  showSummary();
});

menuObjectsButton.addEventListener("click", () => {
  showObjects();
});

document.querySelector("[data-menu-account]").addEventListener("click", () => {
  showAccount();
});

document.querySelectorAll("[data-dashboard-object]").forEach((button) => {
  button.addEventListener("click", () => {
    showObjectSummary();
    setSummaryTab("structure");
  });
});

document.querySelectorAll("[data-dashboard-check]").forEach((button) => {
  button.addEventListener("click", () => {
    showCheckDetail(button.dataset.dashboardCheck);
  });
});

accountLinkButton.addEventListener("click", () => {
  clientForm.classList.remove("is-hidden");
  accountLinkButton.classList.add("is-hidden");
  if (!contractorPlanList.children.length) {
    addContractorPlanRow();
  }
});

addContractorPlanButton.addEventListener("click", () => {
  addContractorPlanRow();
});

contractorPlanList.addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove-contractor-plan]");

  if (!removeButton) {
    return;
  }

  removeButton.closest(".contractor-plan-row")?.remove();

  if (!contractorPlanList.children.length) {
    addContractorPlanRow();
  }
});

cancelClientButton.addEventListener("click", () => {
  resetClientForm();
  clientForm.classList.add("is-hidden");
  accountLinkButton.classList.remove("is-hidden");
});

saveClientButton.addEventListener("click", async () => {
  const name = clientName.value.trim();
  const email = document.querySelector('#clientEmail').value.trim();
  const objectIds = Array.from(document.querySelectorAll('#inviteObjectList input:checked'), input => Number(input.value));

  if (!name) {
    showSnackbar("Введите название подрядчика");
    return;
  }
  if (!email || !document.querySelector('#clientEmail').checkValidity()) { showSnackbar('Укажите email подрядчика'); return; }
  if (!objectIds.length) { showSnackbar('Выберите хотя бы один объект'); return; }

  saveClientButton.disabled = true;

  try {
    const documentItems = Array.from(clientForm.querySelectorAll(".document-item"));

    for (const item of documentItems) {
      if (item._documentFile) {
        await uploadRealFile(item._documentFile, {
          kind: "document",
          displayName: `${item.dataset.documentLabel || "Документ"} — ${item._documentFile.name}`,
        });
      }
    }

    await apiRequest("/organization/contractor-invites.php", {
      method: "POST",
      body: JSON.stringify({ name, email, objectIds, checks: collectContractorPlans() }),
    });
    resetClientForm();
    clientForm.classList.add("is-hidden");
    accountLinkButton.classList.remove("is-hidden");
    await loadAccount();
    showSnackbar("Приглашение подрядчика сохранено");
  } catch (error) {
    showSnackbar(error.message);
  } finally {
    saveClientButton.disabled = false;
  }
});

showEmployeeFormButton.addEventListener("click", () => {
  employeeForm.classList.remove("is-hidden");
  showEmployeeFormButton.classList.add("is-hidden");
});

cancelEmployeeButton.addEventListener("click", () => {
  employeeForm.classList.add("is-hidden");
  showEmployeeFormButton.classList.remove("is-hidden");
});

saveEmployeeButton.addEventListener("click", async () => {
  const name = employeeName.value.trim();
  const email = employeeEmail.value.trim();

  if (!name || !email) {
    showSnackbar("Заполните ФИО и email сотрудника");
    return;
  }

  try {
    await apiRequest("/organization/employees.php", {
      method: "POST",
      body: JSON.stringify({
        fullName: name,
        email,
      }),
    });
    employeeName.value = "";
    employeeEmail.value = "";
    employeeForm.classList.add("is-hidden");
    showEmployeeFormButton.classList.remove("is-hidden");
    await loadAccount();
    showSnackbar("Сотрудник добавлен");
  } catch (error) {
    showSnackbar(error.message);
  }
});

accountDocuments.addEventListener("click", (event) => {
  event.stopPropagation();
});

async function signOut(event) {
  const button = event.currentTarget;
  button.disabled = true;
  try {
    if (!useMockFlow) await apiRequest("/auth/logout.php", { method: "POST" });
    appState.currentUser = null;
    appState.account = {};
    appState.contractor.account = {};
    resetToRegistration();
  } catch (error) {
    showSnackbar(error.message);
  } finally {
    button.disabled = false;
  }
}
logoutButton.addEventListener("click", signOut);

addObjectButton.addEventListener("click", () => {
  roomCount = 0;
  roomsList.innerHTML = "";
  showObjectStep(1);
});

startInspectionButton.addEventListener("click", () => {
  showContractorObjectSelect();
});

dashboardObjectsHeadingButton.addEventListener("click", () => {
  showObjects();
});

dashboardChecksHeadingButton.addEventListener("click", () => {
  openDashboardChecksOverview();
});

addObjectFromObjectsButton.addEventListener("click", () => {
  roomCount = 0;
  roomsList.innerHTML = "";
  showObjectStep(1);
});

document.querySelectorAll("[data-start-contractor-inspection]").forEach((button) => {
  button.addEventListener("click", () => {
    showContractorEmployeeSelect("inspection");
  });
});

document.querySelectorAll("[data-select-contractor-object]").forEach((button) => {
  button.addEventListener("click", () => {
    showContractorEmployeeSelect("inspection");
  });
});

document.querySelectorAll("[data-contractor-dashboard-target]").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.contractorDashboardTarget === "objects") {
      showObjects();
      return;
    }

    showContractorObjectSelect();
  });
});

continueInspectionEmployeeButton.addEventListener("click", async () => {
  if (inspectionEmployeeNextTarget === "inspection") {
    if (!appState.contractor.currentObjectId) {
      showSnackbar("Сначала выберите объект");
      showContractorObjectSelect();
      return;
    }

    continueInspectionEmployeeButton.disabled = true;

    try {
      await saveCurrentContractorInspectionDraft();
      showContractorInspection();
    } catch (error) {
      showSnackbar(error.message);
    } finally {
      continueInspectionEmployeeButton.disabled = false;
    }
    return;
  }

  showContractorObjectSelect();
});

document.querySelectorAll(".summary-button").forEach((button) => {
  button.addEventListener("click", () => {
    showObjectSummary();
    setSummaryTab("structure");
  });
});

document.querySelectorAll("[data-summary-tab]").forEach((button) => {
  button.addEventListener("click", () => {
    setSummaryTab(button.dataset.summaryTab);
  });
});

document.querySelectorAll("[data-open-check]").forEach((button) => {
  button.addEventListener("click", () => {
    showCheckDetail(button.dataset.checkType);
  });
});

if (requestInspectionButton) {
  requestInspectionButton.addEventListener("click", () => {
    if (!appState.currentObjectId) {
      showSnackbar("Сначала выберите объект");
      return;
    }

    apiRequest("/organization/inspection-requests.php", {
      method: "POST",
      body: JSON.stringify({
        objectId: appState.currentObjectId,
      }),
    })
      .then(() => {
        showModal("Проверка запрошена", "Заявка сохранена. Предстоящая проверка появится на главной.");
        loadDashboard();
      })
      .catch((error) => {
        showSnackbar(error.message);
      });
  });
}

inspectionModalClose.addEventListener("click", () => {
  hideInspectionModal();
});

inspectionModal.addEventListener("click", (event) => {
  if (event.target === inspectionModal) {
    hideInspectionModal();
  }
});

decommissionCancelButton.addEventListener("click", () => {
  hideDecommissionModal();
});

decommissionModal.addEventListener("click", (event) => {
  if (event.target === decommissionModal) {
    hideDecommissionModal();
  }
});

decommissionConfirmButton.addEventListener("click", () => {
  if (pendingDecommissionButton) {
    const card = pendingDecommissionButton.closest(".inspection-card");
    const resultSelect = card?.querySelector('[data-inspection-result]');
    card.dataset.decommissioned = "true";
    card.classList.add("is-decommissioned");

    if (resultSelect) {
      resultSelect.value = "Требуется замена";
    }
  }

  hideDecommissionModal();
  showSnackbar("Снятие с эксплуатации будет сохранено в проверке");
  pendingDecommissionButton = null;
});

deleteObjectCancelButton.addEventListener("click", () => {
  hideDeleteObjectModal();
});

deleteObjectModal.addEventListener("click", (event) => {
  if (event.target === deleteObjectModal) {
    hideDeleteObjectModal();
  }
});

deleteObjectConfirmButton.addEventListener("click", async () => {
  if (getAccountType() !== "organization") {
    hideDeleteObjectModal();
    showSnackbar("Удалить объект может только организация");
    return;
  }

  const objectId = appState.currentObjectId;

  if (!objectId) {
    hideDeleteObjectModal();
    showSnackbar("Объект не выбран");
    return;
  }

  deleteObjectConfirmButton.disabled = true;

  try {
    await apiRequest(`/organization/object.php?id=${encodeURIComponent(objectId)}`, {
      method: "DELETE",
    });
    hideDeleteObjectModal();
    appState.currentObjectId = null;
    appState.currentObject = null;
    appState.currentExtinguisher = null;
    setObjectEditMode(false);
    await loadDashboard();
    await loadObjects();
    showObjects();
    showSnackbar("Объект удален");
  } catch (error) {
    showSnackbar(error.message);
  } finally {
    deleteObjectConfirmButton.disabled = false;
  }
});

addExtinguisherButton.addEventListener("click", () => {
  openAddExtinguisher();
});

saveExtinguisherButton.addEventListener("click", async () => {
  const details = getAddExtinguisherDetails();

  if (addExtinguisherReturnTarget === "contractorInspection") {
    const number = details.assignedNumber || details.number;

    if (!number) {
      showSnackbar("Введите присвоенный номер огнетушителя");
      return;
    }

    if (collectContractorInspectionItems().some(item => sameEquipmentNumber(item.number, number))) {
      showSnackbar("На этом объекте уже есть огнетушитель с таким номером.");
      return;
    }

    if (!details.responsiblePerson) {
      showSnackbar("Укажите ответственное лицо");
      addExtinguisherFormFields.querySelector("[data-add-ext-responsible-person]")?.focus();
      return;
    }

    saveExtinguisherButton.disabled = true;

    try {
      photoUpload.dataset.fileIds = JSON.stringify(await photoUpload._uploadPhotos(appState.contractor.currentObjectId));
      returnFromAddExtinguisher("Огнетушитель добавлен в проверку");
      photoUpload._renderPhoto({});
    } catch (error) {
      showSnackbar(error.message);
    } finally {
      saveExtinguisherButton.disabled = false;
    }
    return;
  }

  if (!appState.currentObjectId) {
    showSnackbar("Сначала выберите объект");
    return;
  }

  const number = details.assignedNumber || details.number;

  if (!number) {
    showSnackbar("Введите присвоенный номер огнетушителя");
    return;
  }

  if (!details.responsiblePerson) {
    showSnackbar("Укажите ответственное лицо");
    addExtinguisherFormFields.querySelector("[data-add-ext-responsible-person]")?.focus();
    return;
  }

  saveExtinguisherButton.disabled = true;

  try {
    const photoFileIds = await photoUpload._uploadPhotos(appState.currentObjectId);
    await apiRequest(`/${getAccountType()}/extinguishers.php`, {
      method: "POST",
      body: JSON.stringify({
      objectId: appState.currentObjectId,
      roomId: details.roomId,
      floorName: details.floorName,
      fireZone: details.fireZone,
      buildingName: details.buildingName,
      manualPlace: details.manualPlace,
      exactPlace: details.exactPlace,
      number,
      name: details.name,
      typeMark: details.typeMark,
      placementDate: details.placementDate,
      manufacturer: details.manufacturer,
      factoryNumber: details.factoryNumber,
      manufactureDate: details.manufactureDate,
      nextRechargeDate: details.nextRechargeDate,
      serviceLife: details.serviceLife,
      responsiblePerson: details.responsiblePerson,
      otvMark: details.otvMark,
      initialMass: details.mass,
      photoFileIds,
      }),
    });
    addExtinguisherFormFields.querySelectorAll("input").forEach((input) => {
      input.value = "";
    });
    photoUpload._renderPhoto({});
    await openObjectSummary(appState.currentObjectId);
    returnFromAddExtinguisher("Огнетушитель добавлен");
  } catch (error) {
    showSnackbar(error.message);
  } finally {
    saveExtinguisherButton.disabled = false;
  }
});

addIssueButton.addEventListener("click", () => {
  openAddIssue();
});

editObjectButton.addEventListener("click", () => {
  setObjectEditMode(true);
});

objectEditPanel.addEventListener("click", async (event) => {
  const formElement = objectEditPanel.querySelector("[data-object-edit-form]");

  if (!formElement) {
    return;
  }

  const addRoomButton = event.target.closest("[data-edit-add-room]");
  const addLocationButton = event.target.closest("[data-edit-add-location]");
  const removeLocationButton = event.target.closest("[data-edit-remove-location]");
  const removeRoomButton = event.target.closest("[data-edit-remove-room]");
  const cancelButton = event.target.closest("[data-cancel-object-edit]");
  const saveButton = event.target.closest("[data-save-object-edit]");
  const deleteButton = event.target.closest("[data-delete-object]");

  if (addRoomButton) {
    formElement.querySelector("[data-edit-room-list]").append(createObjectEditRoomCard());
    refreshObjectEditPlaceSelects(formElement);
    refreshObjectEditControls(formElement);
    return;
  }

  if (addLocationButton) {
    const card = addLocationButton.closest(".object-edit-card");
    card.querySelector("[data-edit-location-list]").append(createObjectEditLocationRow());
    refreshObjectEditPlaceSelects(formElement);
    refreshObjectEditControls(formElement);
    card.querySelector(".object-edit-location-row:last-child [data-edit-location]")?.focus();
    return;
  }

  if (removeLocationButton) {
    if (!removeLocationButton.disabled) {
      removeLocationButton.closest(".object-edit-location-row")?.remove();
      refreshObjectEditPlaceSelects(formElement);
      refreshObjectEditControls(formElement);
    }
    return;
  }

  if (removeRoomButton) {
    if (!removeRoomButton.disabled) {
      removeRoomButton.closest(".object-edit-card")?.remove();
      refreshObjectEditPlaceSelects(formElement);
      refreshObjectEditControls(formElement);
    }
    return;
  }

  if (cancelButton) {
    setObjectEditMode(false);
    showSnackbar("Изменения отменены");
    return;
  }

  if (deleteButton) {
    showDeleteObjectModal();
    return;
  }

  if (saveButton) {
    const payload = collectObjectEditFormData();

    if (!payload.name) {
      showSnackbar("Введите название объекта");
      return;
    }

    saveButton.disabled = true;

    try {
      await apiRequest(`/${getAccountType()}/object.php?id=${encodeURIComponent(appState.currentObjectId)}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
      });
      await openObjectSummary(appState.currentObjectId);
      if (getAccountType() === "contractor") {
        await loadContractorDashboard();
        await loadContractorObjects();
      } else {
        await loadDashboard();
        await loadObjects();
      }
      showSnackbar("Изменения сохранены");
    } catch (error) {
      showSnackbar(error.message);
    } finally {
      saveButton.disabled = false;
    }
  }
});

objectEditPanel.addEventListener("input", (event) => {
  if (!event.target.matches("[data-edit-room-name], [data-edit-room-floor], [data-edit-location]")) {
    return;
  }

  const formElement = objectEditPanel.querySelector("[data-object-edit-form]");
  refreshObjectEditPlaceSelects(formElement);
  refreshObjectEditControls(formElement);
});

objectEditPanel.addEventListener("change", (event) => {
  if (!event.target.matches("[data-edit-ext-room]")) {
    return;
  }

  event.target.dataset.selectedRoomKey = event.target.value;
  const formElement = objectEditPanel.querySelector("[data-object-edit-form]");
  refreshObjectEditControls(formElement);
});

saveIssueButton.addEventListener("click", async () => {
  if (!appState.currentObjectId) {
    showSnackbar("Сначала выберите объект");
    return;
  }

  const issueForm = addIssueScreen.querySelector(".extinguisher-form");
  const extinguisherSelect = issueForm.querySelector("select[aria-label='Выбрать огнетушитель']");
  const extinguisherId = extinguisherSelect?.value || "";
  const comment = document.querySelector("#issueComment")?.value.trim() || "";
  const title = extinguisherId
    ? `Неисправность огнетушителя № ${extinguisherSelect.selectedOptions[0]?.textContent.replace("Огнетушитель № ", "") || ""}`
    : "Неисправность на объекте";

  saveIssueButton.disabled = true;

  try {
    const photoFileId = await uploadPendingPhoto(issuePhotoUpload, appState.currentObjectId);
    await apiRequest(`/${getAccountType()}/issues.php`, {
      method: "POST",
      body: JSON.stringify({
      objectId: appState.currentObjectId,
      extinguisherId,
      title,
      comment,
      photoFileId,
      }),
    });
    issuePhotoUpload._renderPhoto({});
    await openObjectSummary(appState.currentObjectId);
    setSummaryTab("issues");
    document.querySelector("#issueComment").value = "";
    showSnackbar("Неисправность зафиксирована");
  } catch (error) {
    showSnackbar(error.message);
  } finally {
    saveIssueButton.disabled = false;
  }
});

document.querySelectorAll("[data-object-next]").forEach((button) => {
  button.addEventListener("click", () => {
    if (currentObjectStep === 2 && roomCount === 0) {
      addRoom();
      return;
    }

    showObjectStep(Math.min(currentObjectStep + 1, 3));
  });
});

document.querySelectorAll("[data-object-back]").forEach((button) => {
  button.addEventListener("click", () => {
    if (currentObjectStep === 1) {
      showDashboard();
      return;
    }

    showObjectStep(currentObjectStep - 1);
  });
});

document.querySelectorAll("[data-add-room]").forEach((button) => {
  button.addEventListener("click", () => {
    addRoom();
  });
});

function createDocumentItem(label, file) {
  const item = document.createElement("div");
  item.className = "document-item";
  item._documentFile = file;
  item.dataset.documentLabel = label;
  item.innerHTML = `
    <span class="document-icon">${escapeHtml((file.name.split(".").pop() || "FILE").toUpperCase())}</span>
    <span class="document-name">${escapeHtml(file.name)}</span>
    <button type="button" class="document-action" data-replace-document>Заменить</button>
    <button type="button" class="document-action is-danger" data-remove-document>Удалить</button>
  `;

  const replacementInput = document.createElement("input");
  replacementInput.type = "file";
  replacementInput.accept = DOCUMENT_ACCEPT;
  replacementInput.className = "file-input-hidden";
  replacementInput.hidden = true;
  replacementInput.setAttribute("aria-hidden", "true");
  replacementInput.tabIndex = -1;
  item.append(replacementInput);

  item.querySelector("[data-replace-document]").addEventListener("click", (event) => {
    event.stopPropagation();
    replacementInput.click();
  });

  replacementInput.addEventListener("change", () => {
    try {
      const nextFile = validateLocalFile(replacementInput.files?.[0], "document");
      item._documentFile = nextFile;
      item.querySelector(".document-name").textContent = nextFile.name;
      item.querySelector(".document-icon").textContent = (nextFile.name.split(".").pop() || "FILE").toUpperCase();
    } catch (error) {
      replacementInput.value = "";
      showSnackbar(error.message);
    }
  });

  item.querySelector("[data-remove-document]").addEventListener("click", (event) => {
    event.stopPropagation();
    item.remove();
  });

  return item;
}

function createPhotoItem({ name, url }) {
  const item = document.createElement("div");
  item.className = "photo-item";
  item.innerHTML = `
    <img class="photo-preview-image" src="${escapeHtml(url)}" alt="Загруженное фото" />
    <span class="document-name">${escapeHtml(name || "Фото")}</span>
    <button type="button" class="document-action" data-replace-photo>Заменить</button>
    <button type="button" class="document-action is-danger" data-remove-photo>Удалить</button>
  `;
  return item;
}

function bindPhotoUpload(container, button, initialFileId = 0, initialName = "") {
  button.textContent = "Выбрать из галереи";

  const actions = document.createElement("div");
  actions.className = "photo-upload-actions";
  container.insertBefore(actions, button);
  actions.append(button);

  const cameraButton = document.createElement("button");
  cameraButton.type = "button";
  cameraButton.className = "upload-button";
  cameraButton.textContent = "Сделать фото";
  actions.append(cameraButton);

  if (!container.querySelector(".upload-hint")) {
    const hint = document.createElement("small");
    hint.className = "upload-hint";
    hint.textContent = "JPG, PNG или WEBP · до 10 МБ · галерея или камера";
    container.append(hint);
  }

  const input = document.createElement("input");
  input.type = "file";
  input.accept = PHOTO_ACCEPT;
  input.className = "file-input-hidden";
  input.hidden = true;
  input.setAttribute("aria-hidden", "true");
  input.tabIndex = -1;
  container.append(input);

  const cameraInput = document.createElement("input");
  cameraInput.type = "file";
  cameraInput.accept = "image/*";
  cameraInput.setAttribute("capture", "environment");
  cameraInput.className = "file-input-hidden";
  cameraInput.hidden = true;
  cameraInput.setAttribute("aria-hidden", "true");
  cameraInput.tabIndex = -1;
  container.append(cameraInput);

  const render = ({ file = null, fileId = 0, name = "", url = "" }) => {
    const previous = container.querySelector(".photo-item");
    const previousUrl = previous?.dataset.localUrl || "";

    if (previousUrl) {
      URL.revokeObjectURL(previousUrl);
    }

    previous?.remove();
    container._pendingFile = file;
    container.dataset.fileId = fileId ? String(fileId) : "";

    if (!file && !fileId) {
      actions.classList.remove("is-hidden");
      return;
    }

    const previewUrl = url || (file ? URL.createObjectURL(file) : getFileUrl(fileId));
    const item = createPhotoItem({ name: name || file?.name || "Фото", url: previewUrl });

    if (file && previewUrl) {
      item.dataset.localUrl = previewUrl;
    }

    item.querySelector("[data-replace-photo]").addEventListener("click", () => input.click());
    item.querySelector("[data-remove-photo]").addEventListener("click", () => {
      input.value = "";
      cameraInput.value = "";
      render({});
    });
    container.prepend(item);
    actions.classList.add("is-hidden");
  };

  button.addEventListener("click", () => input.click());
  cameraButton.addEventListener("click", () => cameraInput.click());

  const handlePhotoChange = (sourceInput) => {
    try {
      const file = validateLocalFile(sourceInput.files?.[0], "photo");
      render({ file, name: file.name });
    } catch (error) {
      sourceInput.value = "";
      showSnackbar(error.message);
    }
  };

  input.addEventListener("change", () => handlePhotoChange(input));
  cameraInput.addEventListener("change", () => handlePhotoChange(cameraInput));

  if (initialFileId) {
    render({ fileId: initialFileId, name: initialName || "Фото огнетушителя" });
  }

  container._renderPhoto = render;
  return container;
}

async function uploadPendingPhoto(container, objectId) {
  if (!container?._pendingFile) {
    return Number(container?.dataset.fileId || 0);
  }

  const uploaded = await uploadRealFile(container._pendingFile, { kind: "photo", objectId });
  container._renderPhoto({ fileId: uploaded.id, name: uploaded.name, url: getFileUrl(uploaded.id) });
  return Number(uploaded.id);
}

function photoIds(record) {
  let ids = record.photoFileIds || record.photo_file_ids || [];
  if (typeof ids === 'string') {
    try { ids = JSON.parse(ids); } catch { ids = []; }
  }
  return [...new Set([...(Array.isArray(ids) ? ids : []), record.photo_file_id || record.photoFileId].map(Number).filter(id => id > 0))];
}

function photoMarkup(id, caption = '') {
  const url = getFileUrl(id);
  return `<figure class="equipment-photo"><a href="${url}" target="_blank" rel="noopener"><img src="${url}" alt="Фото огнетушителя" loading="lazy" /></a>${caption ? `<figcaption>${escapeHtml(caption)}</figcaption>` : ''}</figure>`;
}

function bindPhotoCollection(container, button, initial = []) {
  const previews = document.createElement('div');
  previews.className = 'equipment-photo-previews';
  container.prepend(previews);
  button.textContent = '+ Добавить фото';
  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.accept = PHOTO_ACCEPT;
  fileInput.multiple = true;
  fileInput.hidden = true;
  const camera = button.cloneNode();
  camera.removeAttribute('id');
  camera.removeAttribute('data-contractor-photo-upload');
  camera.textContent = 'Сделать фото';
  const cameraInput = document.createElement('input');
  cameraInput.type = 'file';
  cameraInput.accept = 'image/*';
  cameraInput.setAttribute('capture', 'environment');
  cameraInput.hidden = true;
  container.append(camera, fileInput, cameraInput);

  let entries = [];
  function clear() {
    entries.forEach(entry => { if (entry.url) URL.revokeObjectURL(entry.url); });
    entries = [];
    previews.replaceChildren();
  }
  function render() {
    previews.replaceChildren();
    entries.forEach(entry => {
      const row = createPhotoItem({ name: entry.file?.name || 'Фото огнетушителя', url: entry.url || getFileUrl(entry.id) });
      row.querySelector('[data-replace-photo]').remove();
      row.querySelector('[data-remove-photo]').addEventListener('click', () => {
        if (entry.url) URL.revokeObjectURL(entry.url);
        entries = entries.filter(item => item !== entry);
        render();
      });
      previews.append(row);
    });
  }
  const add = input => {
    try {
      const files = Array.from(input.files || [], file => validateLocalFile(file, 'photo'));
      if (entries.length + files.length > 10) throw new Error('Можно добавить до 10 фотографий');
      entries.push(...files.map(file => ({ file, url: URL.createObjectURL(file) })));
      render();
    } catch (error) {
      showSnackbar(error.message);
    } finally { input.value = ''; }
  };
  button.addEventListener('click', () => fileInput.click());
  camera.addEventListener('click', () => cameraInput.click());
  fileInput.addEventListener('change', () => add(fileInput));
  cameraInput.addEventListener('change', () => add(cameraInput));
  container._setPhotos = (ids = []) => { clear(); entries = ids.map(id => ({ id })); render(); };
  container._renderPhoto = () => container._setPhotos();
  container._uploadPhotos = async objectId => {
    for (const entry of entries) {
      if (!entry.file) continue;
      const uploaded = await uploadRealFile(entry.file, { kind: 'photo', objectId });
      URL.revokeObjectURL(entry.url);
      Object.assign(entry, { id: Number(uploaded.id), file: null, url: null });
    }
    render();
    return entries.map(entry => entry.id);
  };
  container._setPhotos(initial);
}

async function uploadPendingInspectionPhotos(objectId) {
  const cards = Array.from(inspectionList.querySelectorAll(".inspection-card"));

  for (const card of cards) {
    const container = card.querySelector(".photo-upload");

    if (container) {
      card.dataset.photoFileIds = JSON.stringify(await container._uploadPhotos(objectId));
    }
  }
}

function bindContractorPhotoUpload(button, data = {}) {
  const container = button.parentElement;
  bindPhotoCollection(container, button, photoIds(data));
}

function bindDecommissionButton(button) {
  button.addEventListener("click", () => {
    showDecommissionModal(button);
  });
}

function saveInspectionFormState(form) {
  form.querySelectorAll("input, textarea").forEach((input) => {
    if (input.type === "file") {
      return;
    }

    if (input.type === "checkbox") {
      input.defaultChecked = input.checked;
      return;
    }
    input.defaultValue = input.value;
  });

  form.querySelectorAll("select").forEach((select) => {
    Array.from(select.options).forEach((option) => {
      option.defaultSelected = option.selected;
    });
  });
}

function resetInspectionFormState(form) {
  form.querySelectorAll("input, textarea").forEach((input) => {
    if (input.type === "file") {
      return;
    }

    if (input.type === "checkbox") {
      input.checked = input.defaultChecked;
      return;
    }
    input.value = input.defaultValue;
  });

  form.querySelectorAll("select").forEach((select) => {
    const savedIndex = Array.from(select.options).findIndex((option) => option.defaultSelected);
    select.selectedIndex = savedIndex >= 0 ? savedIndex : 0;
  });
}

async function saveCurrentContractorInspectionDraft(savedExtinguisherId = null) {
  const objectId = appState.contractor.currentObjectId;

  if (!objectId) {
    return;
  }

  await uploadPendingInspectionPhotos(objectId);
  const items = collectContractorInspectionItems();
  appState.contractor.inspectionDrafts[objectId] = {
    items,
    inspectionType: inspectionTypeSelect.value,
    comment: document.querySelector("#inspectionSummaryComment").value.trim(),
  };

  await apiRequest("/contractor/inspection-draft.php", {
    method: "POST",
    body: JSON.stringify({
      objectId,
      employeeName: inspectionEmployeeSelect.value,
      inspectionType: inspectionTypeSelect.value,
    comment: document.querySelector("#inspectionSummaryComment").value.trim(),
      items,
      savedExtinguisherId,
    }),
  });
}

function applyContractorInspectionDraft(objectId) {
  const draft = appState.contractor.inspectionDrafts[objectId];

  document.querySelector("#inspectionSummaryComment").value = draft?.comment || "";
  if (!draft || !appState.contractor.currentObject) {
    return;
  }

  const items = Array.isArray(draft) ? draft : draft.items || [];
  inspectionTypeSelect.value = Array.isArray(draft) ? "Ежеквартальная" : draft.inspectionType || "Ежеквартальная";

  appState.contractor.currentObject.extinguishers = items.map((item) => ({
    id: item.id,
    room_id: item.roomId,
    number: item.number,
    room_name: item.place,
    exact_place: item.exactPlace || item.exact_place || "",
    name: item.name,
    typeMark: item.typeMark || item.name,
    status: item.decommissioned ? "decommissioned" : item.result === "Требует ремонта" || item.result === "Требуется замена" ? "broken" : item.result === "Требует перезарядки" ? "needs_check" : "ok",
    placementDate: item.placementDate,
    manufacturer: item.manufacturer,
    releaseDate: item.releaseDate,
    manufactureDate: item.manufactureDate || item.releaseDate,
    factoryNumber: item.factoryNumber,
    assignedNumber: item.assignedNumber,
    nextRechargeDate: item.nextRechargeDate,
    serviceLife: item.serviceLife,
    responsiblePerson: item.responsiblePerson,
    photoFileIds: photoIds(item),
    nextTestDate: item.nextTestDate,
    rechargeDate: item.rechargeDate,
    otvMark: item.otvMark,
    initialMass: item.initialMass,
    postRechargeResult: item.postRechargeResult,
    comment: item.comment,
    mass: item.mass,
    checkType: item.checkType,
    workTypes: getInspectionWorkTypes(item),
    result: item.result,
    checked: Boolean(item.checked),
    decommissioned: item.decommissioned,
  }));
}

function sameEquipmentNumber(left, right) {
  return String(left || '').trim().toLocaleLowerCase() === String(right || '').trim().toLocaleLowerCase();
}

function bindInspectionEditButtons(card) {
  const form = card.querySelector(".inspection-form");
  const saveButton = card.querySelector("[data-save-inspection-changes]");
  const cancelButton = card.querySelector("[data-cancel-inspection-changes]");

  saveButton.addEventListener("click", async () => {
    const validationError = getInspectionCardValidationError(card);

    if (validationError) {
      showSnackbar(validationError.message);
      validationError.field.focus();
      return;
    }

    const numberField = card.querySelector('[data-inspection-assigned-number]');
    const number = numberField?.value.trim();
    const duplicate = number && !sameEquipmentNumber(number, card.dataset.number)
      && [...inspectionList.querySelectorAll('.inspection-card')].some(other => other !== card
        && sameEquipmentNumber(other.querySelector('[data-inspection-assigned-number]')?.value || other.dataset.number, number));
    if (!number || duplicate) {
      showSnackbar(duplicate ? 'На этом объекте уже есть огнетушитель с таким номером.' : 'Укажите присвоенный номер.');
      numberField?.focus();
      return;
    }

    const previousChecked = card.dataset.checked === "true";
    card.dataset.checked = "true";
    updateInspectionCardCheckedState(card);
    saveButton.disabled = true;

    try {
      await saveCurrentContractorInspectionDraft(Number(card.dataset.extinguisherId) || null);
      saveInspectionFormState(form);
      updateInspectionCardTitle(card);
      card.dataset.savedChecked = "true";
      card.dataset.savedPhotoFileIds = card.dataset.photoFileIds || "[]";
      const toggle = card.querySelector(".inspection-card-toggle");
      card.classList.remove("is-open");
      toggle?.setAttribute("aria-expanded", "false");
      form.hidden = true;
      toggle?.focus({ preventScroll: true });
      card.scrollIntoView({ block: "nearest" });
      window.dispatchEvent(new Event('fire:qr-context'));
      showSnackbar("Изменения сохранены");
    } catch (error) {
      card.dataset.checked = String(previousChecked);
      updateInspectionCardCheckedState(card);
      showSnackbar(error.message);
    } finally {
      saveButton.disabled = false;
    }
  });

  cancelButton.addEventListener("click", () => {
    card.dataset.checked = card.dataset.savedChecked || "false";
    updateInspectionCardCheckedState(card);
    resetInspectionFormState(form);
    updateInspectionRechargeDateVisibility(card);
    updateInspectionCardTitle(card);
    const photoContainer = card.querySelector(".photo-upload");
    card.dataset.photoFileIds = card.dataset.savedPhotoFileIds || "[]";
    photoContainer?._setPhotos(JSON.parse(card.dataset.photoFileIds));

    showSnackbar("Изменения отменены");
  });
}

function getInspectionCardValidationError(card) { return window.FireInspection.validateCard(card); }

function getSelectOptions(options, selectedValue) {
  return options
    .map((option) => `<option${option === selectedValue ? " selected" : ""}>${escapeHtml(option)}</option>`)
    .join("");
}

function formatExtinguisherPlace(extinguisher) {
  const place = [extinguisher.room_name, extinguisher.floor_name, extinguisher.fire_zone]
    .filter(Boolean)
    .join(", ");
  if (getAccountType() !== "organization") return place;
  return place || extinguisher.manual_place || extinguisher.manualPlace || extinguisher.place || "";
}

function getExtinguisherExactPlace(extinguisher) {
  return extinguisher?.exact_place || extinguisher?.exactPlace || "";
}

function getInspectionItemExactPlace(item) {
  return item?.exact_place || item?.exactPlace || "";
}

function separateLocation(extinguisher) {
  const detail = getExtinguisherExactPlace(extinguisher);
  if (getAccountType() !== "organization" || !detail) return detail;
  const finalPart = formatExtinguisherPlace(extinguisher).split(", ").at(-1);
  return finalPart.trim().toLocaleLowerCase("ru") === detail.trim().toLocaleLowerCase("ru") ? "" : detail;
}

function formatExtinguisherFullPlace(extinguisher, separator = "\n") {
  return [formatExtinguisherPlace(extinguisher), separateLocation(extinguisher)]
    .filter(Boolean)
    .join(separator);
}

function formatInspectionItemFullPlace(item, separator = "\n") {
  return [item?.place || "", getInspectionItemExactPlace(item)]
    .filter(Boolean)
    .join(separator);
}

function getExtinguisherIssueType(extinguisher) {
  const title = String(extinguisher?.latest_issue_title || "").trim();
  return title.replace(/^Огнетушитель\s+№\s*[^:]+:\s*/ui, "");
}

function getExtinguisherStatusText(extinguisherOrStatus) {
  const extinguisher = typeof extinguisherOrStatus === "object" ? extinguisherOrStatus : null;
  const status = extinguisher?.status || extinguisherOrStatus;
  const issueType = extinguisher ? getExtinguisherIssueType(extinguisher) : "";

  if (issueType) {
    return issueType;
  }

  if (status === "broken") {
    return "Неисправен";
  }

  if (status === "decommissioned") {
    return "Снят с эксплуатации";
  }

  if (status === "needs_check") {
    return "Требует проверки";
  }

  return "В норме";
}

function getExtinguisherTypeMark(extinguisher) {
  return extinguisher.type_mark || extinguisher.typeMark || extinguisher.name || "";
}

function getExtinguisherManufactureDate(extinguisher) {
  return extinguisher.manufacture_date || extinguisher.manufactureDate || extinguisher.release_date || extinguisher.releaseDate || "";
}

function getExtinguisherNumber(extinguisher) {
  return extinguisher.assigned_number || extinguisher.assignedNumber || extinguisher.number || "";
}

function formatExtinguisherTitle(extinguisher) {
  const number = getExtinguisherNumber(extinguisher) || "без номера";
  const typeMark = getExtinguisherTypeMark(extinguisher);
  return [`Огнетушитель № ${number}`, typeMark].filter(Boolean).join(" · ");
}

function parseEventDetails(details) {
  if (!details) {
    return {};
  }

  if (typeof details === "object") {
    return details;
  }

  try {
    const parsed = JSON.parse(details);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (error) {
    return {};
  }
}

function eventTimestamp(value) {
  if (!value) {
    return 0;
  }

  const timestamp = new Date(String(value).replace(" ", "T")).getTime();
  return Number.isNaN(timestamp) ? 0 : timestamp;
}

function matchesExtinguisherHistoryItem(extinguisher, item) {
  const extinguisherId = String(extinguisher.id || "");
  const itemExtinguisherId = String(item.extinguisher_id || item.extinguisherId || "");
  const extinguisherNumber = getExtinguisherNumber(extinguisher);
  const itemNumber = item.assigned_number || item.assignedNumber || item.number || "";

  if (itemExtinguisherId) return extinguisherId === itemExtinguisherId;
  const matchingCards = (appState.currentObject?.extinguishers || [])
    .filter(card => String(getExtinguisherNumber(card)) === String(extinguisherNumber));
  return Boolean(extinguisherNumber && String(extinguisherNumber) === String(itemNumber)
    && matchingCards.length === 1 && String(matchingCards[0].id) === extinguisherId);
}

function getExtinguisherHistory(extinguisher) {
  const source = appState.currentObject || {};
  const history = [];
  const inspectionEventIds = new Set();
  const eventRows = (source.extinguisherEvents || []).filter((event) => {
    const eventExtinguisherId = String(event.extinguisher_id || event.extinguisherId || "");
    return eventExtinguisherId && eventExtinguisherId === String(extinguisher.id || "");
  });

  eventRows.forEach((event) => {
    const details = parseEventDetails(event.details);
    const inspectionId = String(details.inspectionId || "");
    const inspectionLabel = details.checkType || details.inspectionType || "";
    const eventResult = details.result || details.title || formatInspectionItemFullPlace(details, ", ") || "";

    if (["check_saved", "rechecked"].includes(event.event_type)) return;
    if (inspectionId) {
      inspectionEventIds.add(inspectionId);
    }

    history.push({
      type: event.event_type === "commissioned" && !inspectionId ? "registered" : event.event_type || "event",
      title: event.event_type === "commissioned" && !inspectionId ? "Поставлен на учёт" : event.title || "Событие",
      at: event.event_at || event.created_at || "",
      actor: event.actor_name || "Не указано",
      actorRole: event.actor_role || "",
      details: details.before && details.after
        ? window.FireHistoryDetails({ before: details.before, after: details.after }, true)
        : [
        inspectionLabel && eventResult ? `${inspectionLabel} · ${eventResult}` : eventResult,
        getInspectionWorkTypes(details).join("; "),
        details.comment || "",
      ].filter(Boolean).join(" · "),
      source: "Журнал событий",
      fullDetails: window.FireHistoryDetails(Object.keys(details).length ? details : event.details),
    });
  });

  if (!history.some((event) => event.type === "registered")) {
    history.push({
      type: "registered",
      title: "Поставлен на учёт",
      at: extinguisher.created_at || "",
      actor: extinguisher.responsible_person || "Не указано",
      actorRole: "organization",
      details: formatExtinguisherFullPlace(extinguisher, ", ") || "Место не указано",
      source: "Карточка огнетушителя",
      fullDetails: formatExtinguisherFullPlace(extinguisher, ", ") || "Место не указано",
    });
  }

  (source.inspections || []).forEach((inspection) => {
    if (pendingObjectCheck(inspection) || inspectionEventIds.has(String(inspection.id || ""))) {
      return;
    }

    (inspection.items || [])
      .filter((item) => matchesExtinguisherHistoryItem(extinguisher, item))
      .forEach((item) => {
        const result = item.result || "Результат не указан";
        let title = getInspectionTitle(inspection);

        if (/замен/ui.test(result)) {
          title = "Отмечен к замене";
        } else if (/ремонт|перезаряд|треб/ui.test(result)) {
          title = "Зафиксировано отклонение";
        }

        history.push({
          type: "inspection",
          title,
          at: inspection.completed_at || inspection.planned_at || inspection.created_at || item.created_at || "",
          actor: inspection.employee_name || inspection.contractor_name || "Не указано",
          actorRole: "contractor",
          details: [`${item.check_type || "Проверка"} · ${result}`, formatInspectionWorkTypes(item), item.comment || ""].filter(Boolean).join(" · "),
          source: getInspectionTitle(inspection),
          fullDetails: window.FireHistoryDetails({ ...item, inspectionType: inspection.inspection_type || getInspectionTitle(inspection), contractor_name: inspection.contractor_name || "", employee_name: inspection.employee_name || "" }),
        });
      });
  });

  (source.issues || [])
    .filter((issue) => String(issue.extinguisher_id || "") === String(extinguisher.id || ""))
    .forEach((issue) => {
      const problemText = String(issue.title || "")
        .replace(/^Огнетушитель\s+№\s*[^:]+:\s*/ui, "")
        .trim()
        .toLocaleLowerCase("ru-RU");
      const issueTime = eventTimestamp(issue.created_at);
      const duplicatesEvent = history.some((event) => {
        if (!["issue", "replacement_required", "decommissioned"].includes(event.type)) {
          return false;
        }

        const eventText = `${event.title || ""} ${event.details || ""}`.toLocaleLowerCase("ru-RU");
        const eventTime = eventTimestamp(event.at);
        return (problemText && eventText.includes(problemText))
          || (issueTime && eventTime && Math.abs(issueTime - eventTime) <= 10000);
      });

      if (duplicatesEvent) {
        return;
      }

      history.push({
        type: "issue",
        title: "Зафиксирована неисправность",
        at: issue.created_at || "",
        actor: "Организация",
        actorRole: "organization",
        details: [issue.title || "", issue.comment || ""].filter(Boolean).join(" · "),
        source: "Неисправность",
        fullDetails: window.FireHistoryDetails(issue),
      });
    });

  const uniqueHistory = [];
  const seen = new Set();

  history.forEach((event) => {
    const key = [event.type, event.title, event.at, event.actor, event.details, event.fullDetails].join("|");

    if (!seen.has(key)) {
      seen.add(key);
      uniqueHistory.push(event);
    }
  });

  return uniqueHistory.sort((left, right) => eventTimestamp(right.at) - eventTimestamp(left.at));
}

function getLifecycleEvent(history, matcher) {
  return history.find((event) => matcher(event)) || null;
}

function formatHistoryActor(event) {
  if (!event) {
    return "Нет данных";
  }

  const role = event.actorRole === "contractor" ? "подрядчик" : event.actorRole === "organization" ? "организация" : "";
  return [event.actor || "Не указано", role].filter(Boolean).join(" · ");
}

function getExtinguisherHistoryRows(full = false) {
  const extinguisher = appState.currentExtinguisher;

  if (!extinguisher) {
    return [];
  }

  return getExtinguisherHistory(extinguisher).map((event) => ({
    date: formatDateTime(event.at),
    action: event.title,
    actor: formatHistoryActor(event),
    details: full ? event.fullDetails || event.details || "" : event.details || "",
    source: event.source || "",
  }));
}

const equipmentDialog = document.querySelector('#equipmentEditDialog');
const equipmentForm = document.querySelector('#equipmentEditForm');
const equipmentEditButton = document.querySelector('#editEquipmentButton');
equipmentEditButton.addEventListener('click', () => {
  const item = appState.currentExtinguisher;
  if (!item) return;
  const fields = equipmentForm.querySelector('.equipment-edit-fields');
  const rooms = appState.currentObject?.rooms || [];
  const labels = [
    ['number', 'Присвоенный номер', 120, true],
    ['type_mark', 'Тип и марка', 255, true], ['exact_place', 'Точное место установки', 500],
    ['manufacturer', 'Изготовитель', 255], ['factory_number', 'Заводской номер', 120],
    ['placement_date', 'Дата размещения', 120], ['manufacture_date', 'Дата изготовления', 120],
    ['next_recharge_date', 'Дата очередной перезарядки', 120], ['service_life', 'Срок службы', 120],
    ['responsible_person', 'Ответственное лицо', 255],
    ['otv_mark', 'Марка / концентрация ОТВ', 255], ['initial_mass', 'Вес по карточке (для ОУ)', 120],
  ];
  fields.innerHTML = labels.map(([key, label, max, required]) =>
    `<label class="field">${label}<input name="${key}" value="${escapeHtml(item[key] ?? (key === 'type_mark' ? item.name : '') ?? '')}" maxlength="${max}" ${required ? 'required' : ''} /></label>`
  ).join('') + '<label class="field">Помещение<select name="room_id"></select></label>';
  const room = fields.querySelector('select');
  room.append(new Option('Не указано', ''));
  rooms.forEach(entry => room.append(new Option([entry.building_name, entry.floor_name, entry.name].filter(Boolean).join(' · '), entry.id)));
  room.value = item.room_id || '';
  feedback(equipmentForm, '');
  equipmentDialog.showModal();
});

equipmentForm.addEventListener('submit', async event => {
  event.preventDefault();
  const button = equipmentForm.querySelector('[type=submit]');
  const id = appState.currentExtinguisher?.id;
  const object = appState.currentObjectId;
  button.disabled = true;
  try {
    const role = getAccountType();
    await apiRequest(`/${role}/objects/${object}/extinguishers/${id}`, { method: 'PATCH', body: JSON.stringify(Object.fromEntries(new FormData(equipmentForm))) });
    const data = await apiRequest(`/${role}/object.php?id=${object}`);
    const changed = data.extinguishers.find(item => Number(item.id) === Number(id));
    appState.currentObject = data;
    if (changed) {
      appState.currentExtinguisher = changed;
      renderExtinguisherDetail(changed);
    }
    equipmentDialog.close();
    showSnackbar('Изменения сохранены');
  } catch (error) {
    feedback(equipmentForm, error.message);
  } finally { button.disabled = false; }
});

function renderExtinguisherDetail(extinguisher) {
  equipmentEditButton.classList.toggle("is-hidden", !["organization", "contractor"].includes(getAccountType()) || useMockFlow);
  const history = getExtinguisherHistory(extinguisher);
  const placementDate = extinguisher.placement_date || extinguisher.placementDate;
  const decommissioned = getLifecycleEvent(history, (event) => event.type === "decommissioned" || /снят/ui.test(event.title));
  const replaced = getLifecycleEvent(history, (event) => event.type === "replaced" || /заменен/ui.test(event.title));
  const replacementRequired = getLifecycleEvent(history, (event) => event.type === "replacement_required" || /замен/ui.test(event.title));
  const place = formatExtinguisherPlace(extinguisher) || "Помещение не указано";
  const exactPlace = separateLocation(extinguisher);
  const organizationView = getAccountType() === "organization";
  const cardDate = (date, missing = "Не указана") => {
    if (!date) return missing;
    return organizationView ? String(date).replace(/^(\d{4})-(\d{2})-(\d{2})$/, "$3.$2.$1") : date;
  };
  const eventCount = new Intl.PluralRules("ru").select(history.length);
  const eventNoun = eventCount === "one" ? "событие" : eventCount === "few" ? "события" : "событий";
  const statusText = getExtinguisherStatusText(extinguisher);
  const statusClass = ["broken", "decommissioned"].includes(extinguisher.status) ? " is-dark" : "";
  const historyMarkup = history.length
    ? history.map((event) => `
        <li class="extinguisher-history-item">
          <span class="history-date">${escapeHtml(formatDateTime(event.at))}</span>
          <strong>${escapeHtml(event.title)}</strong>
          <small>${escapeHtml(formatHistoryActor(event))}</small>
          ${event.details ? `<p>${escapeHtml(event.details)}</p>` : ""}
          ${event.source ? `<em>${escapeHtml(event.source)}</em>` : ""}
        </li>
      `).join("")
    : `<li class="extinguisher-history-item is-empty"><strong>История пока пустая</strong><small>События появятся после добавления, проверки или изменения огнетушителя.</small></li>`;

  extinguisherDetailTitle.textContent = formatExtinguisherTitle(extinguisher);
  extinguisherDetailContent.innerHTML = `
    <section class="extinguisher-passport">
      <div class="extinguisher-passport-head">
        <span>Карточка огнетушителя</span>
        <strong class="extinguisher-status${statusClass}">${escapeHtml(statusText)}</strong>
      </div>
      ${photoIds(extinguisher).map(id => photoMarkup(id)).join('')}
      ${(appState.currentObject?.inspections || []).filter(inspection => !pendingObjectCheck(inspection)).flatMap(inspection => (inspection.items || [])
        .filter(item => String(item.extinguisher_id || item.extinguisherId) === String(extinguisher.id))
        .flatMap(item => photoIds(item).map(id => photoMarkup(id, [getInspectionTitle(inspection), formatDateTime(inspection.completed_at)].filter(Boolean).join(' · '))))).join('')}
      <dl class="extinguisher-passport-grid">
        <div><dt>${organizationView ? "Учётный номер" : "Номер присвоенный"}</dt><dd>${escapeHtml(getExtinguisherNumber(extinguisher) || "Не указан")}</dd></div>
        <div><dt>Дата размещения</dt><dd>${escapeHtml(cardDate(placementDate))}</dd></div>
        <div><dt>Место установки</dt><dd class="extinguisher-place-lines"><span>${escapeHtml(place)}</span>${exactPlace ? `<span>${escapeHtml(exactPlace)}</span>` : ""}</dd></div>
        <div><dt>Тип и марка</dt><dd>${escapeHtml(getExtinguisherTypeMark(extinguisher) || "Не указаны")}</dd></div>
        <div><dt>Завод-изготовитель</dt><dd>${escapeHtml(extinguisher.manufacturer || "Не указан")}</dd></div>
        <div><dt>Заводской номер</dt><dd>${escapeHtml(extinguisher.factory_number || extinguisher.factoryNumber || "Не указан")}</dd></div>
        <div><dt>Дата изготовления</dt><dd>${escapeHtml(cardDate(getExtinguisherManufactureDate(extinguisher)))}</dd></div>
        <div><dt>Очередная перезарядка</dt><dd>${escapeHtml(cardDate(extinguisher.next_recharge_date || extinguisher.nextRechargeDate))}</dd></div>
        <div><dt>Срок службы</dt><dd>${escapeHtml(extinguisher.service_life || extinguisher.serviceLife || "Не указан")}</dd></div>
        <div><dt>Ответственное лицо</dt><dd>${escapeHtml(extinguisher.responsible_person || extinguisher.responsiblePerson || "Не указано")}</dd></div>
      </dl>
    </section>

    <section class="lifecycle-grid" aria-label="Жизненный цикл огнетушителя">
      <div>
        <span>Введен в эксплуатацию</span>
        <strong>${escapeHtml(cardDate(placementDate, "Нет данных"))}</strong>
        <small>${escapeHtml(placementDate ? (extinguisher.responsible_person || "") : "")}</small>
      </div>
      <div>
        <span>Снят с эксплуатации</span>
        <strong>${escapeHtml(decommissioned ? formatDate(decommissioned.at) : "Нет данных")}</strong>
        <small>${escapeHtml(formatHistoryActor(decommissioned))}</small>
      </div>
      <div>
        <span>Заменен</span>
        <strong>${escapeHtml(replaced ? formatDate(replaced.at) : "Нет данных")}</strong>
        <small>${escapeHtml(replaced ? formatHistoryActor(replaced) : replacementRequired ? `Пока только: ${replacementRequired.title}` : "Нет данных")}</small>
      </div>
    </section>

    <section class="extinguisher-history-section">
      <div class="fire-zone-head">
        <h3>История изменений</h3>
        <span>${history.length} ${organizationView ? eventNoun : "событий"}</span>
      </div>
      <ul class="extinguisher-history-list">${historyMarkup}</ul>
    </section>
  `;
}

function openExtinguisherDetail(extinguisherId) {
  const extinguishers = appState.currentObject?.extinguishers || [];
  const extinguisher = extinguishers.find((item) => String(item.id) === String(extinguisherId));

  if (!extinguisher) {
    showSnackbar("Огнетушитель не найден");
    return;
  }

  appState.currentExtinguisher = extinguisher;
  renderExtinguisherDetail(extinguisher);
  showExtinguisherDetail();
  window.dispatchEvent(new Event('fire:qr-context'));
}

function getSafeFileName(value) {
  return String(value || "file")
    .replace(/[\\/:*?"<>|]+/g, "-")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80) || "file";
}

function downloadBlob(blob, fileName) {
  if (/\.pdf$/i.test(fileName) && window.FireDownloadPdf) {
    window.FireDownloadPdf(blob, fileName);
    return;
  }
  saveBlobToDevice(blob, fileName);
}

function saveBlobToDevice(blob, fileName) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

function getExtinguisherTableA1Rows(extinguisher) {
  return [
    ["1. Номер, присвоенный огнетушителю", getExtinguisherNumber(extinguisher) || "Не указан"],
    ["2. Дата размещения огнетушителя на объекте защиты", extinguisher.placement_date || extinguisher.placementDate || "Не указана"],
    ["3. Место установки огнетушителя", [formatExtinguisherPlace(extinguisher), getExtinguisherExactPlace(extinguisher)].filter(Boolean).join(" · ") || "Не указано"],
    ["4. Тип и марка огнетушителя", getExtinguisherTypeMark(extinguisher) || "Не указаны"],
    ["5. Завод — изготовитель огнетушителя", extinguisher.manufacturer || "Не указан"],
    ["6. Заводской номер", extinguisher.factory_number || extinguisher.factoryNumber || "Не указан"],
    ["7. Дата изготовления огнетушителя", extinguisher.release_date || extinguisher.manufacture_date || extinguisher.releaseDate || extinguisher.manufactureDate || "Не указана"],
    ["8. Дата очередной перезарядки огнетушителя", extinguisher.next_recharge_date || extinguisher.nextRechargeDate || "Не указана"],
    ["9. Срок службы огнетушителя", extinguisher.service_life || extinguisher.serviceLife || "Не указан"],
    ["10. Ответственное лицо и его подпись", extinguisher.responsible_person || extinguisher.responsiblePerson || "Не указано"],
  ];
}

async function downloadExtinguisherHistoryExcel() {
    const extinguisher = appState.currentExtinguisher;
    if (!extinguisher) { showSnackbar('Сначала откройте огнетушитель'); return; }
    try {
      await window.FireExport.excel('Карточка огнетушителя № ' + (getExtinguisherNumber(extinguisher) || 'без номера'), [
        { title: 'Карточка', headers: ['Параметр', 'Значение'], rows: getExtinguisherTableA1Rows(extinguisher) },
        { title: 'История изменений', headers: ['Дата', 'Событие', 'Кем', 'Подробности', 'Источник'], rows: getExtinguisherHistoryRows().map(row => [row.date, row.action, row.actor, row.details, row.source]) },
      ]);
    } catch (error) { showSnackbar(error.message || 'Не удалось сформировать Excel'); }
  }

function wrapCanvasText(context, text, maxWidth) {
  const lines = [];

  String(text || "").split(/\r?\n/).forEach((paragraph) => {
    const words = paragraph.split(/\s+/).filter(Boolean);
    let line = "";

    words.forEach((word) => {
      const nextLine = line ? `${line} ${word}` : word;

      if (context.measureText(nextLine).width <= maxWidth || !line) {
        line = nextLine;
      } else {
        lines.push(line);
        line = word;
      }
    });

    lines.push(line);
  });

  return lines.length ? lines : [""];
}

function buildHistoryPdfCanvases(extinguisher, rows) {
  const width = 1754;
  const height = 1240;
  const margin = 72;
  const canvases = [];
  let canvas = document.createElement("canvas");
  let context = canvas.getContext("2d");
  let y = margin;

  const setupPage = () => {
    canvas.width = width;
    canvas.height = height;
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, width, height);
    context.fillStyle = "#202124";
    context.font = "700 38px Arial";
    context.fillText("История изменений", margin, y);
    y += 56;
    context.font = "500 24px Arial";
    context.fillStyle = "#606368";
    context.fillText(`Объект: ${appState.currentObject?.object?.name || "Не указан"}`, margin, y);
    y += 52;
  };

  const newPage = () => {
    canvases.push(canvas);
    canvas = document.createElement("canvas");
    context = canvas.getContext("2d");
    y = margin;
    setupPage();
  };

  setupPage();

  if (!rows.length) {
    rows = [{ date: "Нет данных", action: "История пока пустая", actor: "", details: "", source: "" }];
  }

  rows.forEach((row) => {
    const details = [row.details, row.source].filter(Boolean).join(" · ");
    context.font = "700 25px Arial";
    const actionLines = wrapCanvasText(context, row.action, width - margin * 2 - 310);
    context.font = "500 22px Arial";
    const detailLines = wrapCanvasText(context, details, width - margin * 2 - 310);
    const blockHeight = 42 + actionLines.length * 32 + detailLines.length * 28 + 26;

    if (y + blockHeight > height - margin) {
      newPage();
    }

    context.fillStyle = "#f4f4f6";
    context.fillRect(margin, y, width - margin * 2, blockHeight);
    context.fillStyle = "#8a8d91";
    context.font = "600 20px Arial";
    context.fillText(row.date, margin + 24, y + 34);
    context.fillStyle = "#202124";
    context.font = "700 25px Arial";
    let textY = y + 34;
    actionLines.forEach((line) => {
      context.fillText(line, margin + 310, textY);
      textY += 32;
    });
    context.fillStyle = "#606368";
    context.font = "500 21px Arial";
    context.fillText(row.actor || "Не указано", margin + 310, textY);
    textY += 30;
    detailLines.forEach((line) => {
      context.fillText(line, margin + 310, textY);
      textY += 28;
    });
    y += blockHeight + 18;
  });

  canvases.push(canvas);
  return canvases;
}

function buildExtinguisherTableA1Canvas(extinguisher) {
  const width = 1754;
  const height = 1240;
  const margin = 58;
  const tableTop = 132;
  const labelWidth = 930;
  const tableWidth = width - margin * 2;
  const valueWidth = tableWidth - labelWidth;
  const green = "#42b883";
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  const rows = getExtinguisherTableA1Rows(extinguisher);

  canvas.width = width;
  canvas.height = height;
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, width, height);
  context.fillStyle = green;
  context.font = "500 36px Arial";
  context.fillText("Таблица А.1", margin, 72);

  const preparedRows = rows.map(([label, value]) => {
    context.font = "600 25px Arial";
    const labelLines = wrapCanvasText(context, label, labelWidth - 32);
    context.font = "500 25px Arial";
    const valueLines = wrapCanvasText(context, value, valueWidth - 32);
    return {
      labelLines,
      valueLines,
      height: Math.max(74, Math.max(labelLines.length, valueLines.length) * 31 + 28),
    };
  });
  const naturalHeight = preparedRows.reduce((sum, row) => sum + row.height, 0);
  const availableHeight = height - tableTop - margin;
  const scale = naturalHeight > availableHeight ? availableHeight / naturalHeight : 1;
  let y = tableTop;

  preparedRows.forEach((row) => {
    const rowHeight = row.height * scale;
    context.strokeStyle = green;
    context.lineWidth = 3;
    context.strokeRect(margin, y, tableWidth, rowHeight);
    context.beginPath();
    context.moveTo(margin + labelWidth, y);
    context.lineTo(margin + labelWidth, y + rowHeight);
    context.stroke();

    const fontSize = Math.max(20, 25 * scale);
    const lineHeight = fontSize * 1.24;
    context.fillStyle = "#269c6a";
    context.font = `600 ${fontSize}px Arial`;
    let labelY = y + (rowHeight - row.labelLines.length * lineHeight) / 2 + fontSize;
    row.labelLines.forEach((line) => {
      context.fillText(line, margin + 16, labelY);
      labelY += lineHeight;
    });

    context.fillStyle = "#242424";
    context.font = `500 ${fontSize}px Arial`;
    let valueY = y + (rowHeight - row.valueLines.length * lineHeight) / 2 + fontSize;
    row.valueLines.forEach((line) => {
      context.fillText(line, margin + labelWidth + 16, valueY);
      valueY += lineHeight;
    });
    y += rowHeight;
  });

  return canvas;
}

function binaryStringToUint8Array(value) {
  const bytes = new Uint8Array(value.length);

  for (let index = 0; index < value.length; index += 1) {
    bytes[index] = value.charCodeAt(index) & 0xff;
  }

  return bytes;
}

function createPdfFromCanvases(canvases, options = {}) {
  const pageWidth = options.pageWidth || 595;
  const pageHeight = options.pageHeight || 842;
  const objects = [];

  objects.push("<< /Type /Catalog /Pages 2 0 R >>");
  objects.push(`<< /Type /Pages /Kids [${canvases.map((_, index) => `${3 + index * 3} 0 R`).join(" ")}] /Count ${canvases.length} >>`);

  canvases.forEach((canvas, index) => {
    const pageObjectNumber = 3 + index * 3;
    const imageObjectNumber = pageObjectNumber + 1;
    const contentObjectNumber = pageObjectNumber + 2;
    const imageData = atob(canvas.toDataURL("image/jpeg", 0.92).split(",")[1]);
    const content = `q ${pageWidth} 0 0 ${pageHeight} 0 0 cm /Im${index} Do Q`;

    objects.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /XObject << /Im${index} ${imageObjectNumber} 0 R >> >> /Contents ${contentObjectNumber} 0 R >>`);
    objects.push(`<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${imageData.length} >>\nstream\n${imageData}\nendstream`);
    objects.push(`<< /Length ${content.length} >>\nstream\n${content}\nendstream`);
  });

  let pdf = "%PDF-1.3\n";
  const offsets = [0];

  objects.forEach((object, index) => {
    offsets.push(pdf.length);
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach((offset) => {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([binaryStringToUint8Array(pdf)], { type: "application/pdf" });
}

async function downloadExtinguisherHistoryPdf() {
  const extinguisher = appState.currentExtinguisher;

  if (!extinguisher) {
    showSnackbar("Сначала откройте огнетушитель");
    return;
  }

  if (downloadExtinguisherHistoryPdfButton.disabled) return;
  downloadExtinguisherHistoryPdfButton.disabled = true;
  try {
    const blob = await window.FirePassport.create({
      id: Number(extinguisher.id), number: getExtinguisherNumber(extinguisher) || "без номера",
      type: getExtinguisherTypeMark(extinguisher) || "Огнетушитель",
      status: getExtinguisherStatusText(extinguisher),
      object: appState.currentObject?.object?.name || "Не указан",
      place: formatExtinguisherPlace(extinguisher), location: getExtinguisherExactPlace(extinguisher),
      properties: getExtinguisherTableA1Rows(extinguisher).map(([label, value]) => [label.replace(/^\d+\.\s*/, ""), value]),
      history: getExtinguisherHistoryRows(true),
    });
    downloadBlob(blob, `${getSafeFileName('Карточка огнетушителя № ' + getExtinguisherNumber(extinguisher))}.pdf`);
  } catch (error) {
    showSnackbar(error.message || "Не удалось сформировать PDF. Попробуйте ещё раз.");
  } finally {
    downloadExtinguisherHistoryPdfButton.disabled = false;
  }
}

function getObjectReportSections() {
  const data = appState.currentObject || {};
  const object = data.object || {};
  const extinguishers = data.extinguishers || [];
  const issues = data.issues || [];
  const inspections = data.inspections || [];
  const inspectionItems = inspections.flatMap((inspection) =>
    (inspection.items || []).map((item) => [
      formatDate(inspection.completed_at || inspection.planned_at || inspection.created_at),
      getInspectionTitle(inspection),
      item.number || "",
      formatInspectionItemFullPlace(item),
      formatInspectionWorkTypes(item),
      item.result || "",
      item.comment || "",
      item.next_planned_test_date || "",
      item.recharge_date || "",
      item.next_recharge_date || "",
      item.responsible_person || inspection.employee_name || "",
    ])
  );

  return [
    {
      title: "Объект",
      headers: ["Название", "Адрес", "Организация"],
      rows: [[object.name || "", object.address || "", object.organization_name || ""]],
    },
    {
      title: "Огнетушители",
      headers: ["Номер", "Место", "Тип и марка", "Производитель", "Заводской номер", "Дата изготовления", "Перезарядка", "Состояние", "Ответственный"],
      rows: extinguishers.map((item) => [
        getExtinguisherNumber(item),
        formatExtinguisherFullPlace(item),
        getExtinguisherTypeMark(item),
        item.manufacturer || "",
        item.factory_number || "",
        getExtinguisherManufactureDate(item),
        item.next_recharge_date || "",
        getExtinguisherStatusText(item),
        item.responsible_person || "",
      ]),
    },
    {
      title: "Неисправности",
      headers: ["Дата", "Огнетушитель", "Неисправность", "Комментарий", "Статус"],
      rows: issues.map((issue) => [
        formatDate(issue.created_at),
        issue.extinguisher_number || "",
        issue.title || "",
        issue.comment || "",
        issue.status === "resolved" ? "Устранена" : "Открыта",
      ]),
    },
    {
      title: "Проверки",
      headers: ["Дата", "Тип", "Подрядчик", "Сотрудник", "Огнетушителей"],
      rows: inspections.map((inspection) => [
        formatDate(inspection.completed_at || inspection.planned_at || inspection.created_at),
        getInspectionTitle(inspection),
        inspection.contractor_name || "",
        inspection.employee_name || "",
        (inspection.items || []).length,
      ]),
    },
    {
      title: "Результаты проверок",
      headers: ["Дата", "Проверка", "Номер", "Место", "Выполненные работы", "Результат", "Комментарий", "Следующее испытание", "Перезарядка", "Следующая перезарядка", "Ответственный"],
      rows: inspectionItems,
    },
  ];
}

async function downloadObjectReportExcel() {
    try { await window.FireExport.excel('Сводка-' + (appState.currentObject?.object?.name || 'Объект'), getObjectReportSections()); }
    catch (error) { showSnackbar(error.message || 'Не удалось сформировать Excel'); }
  }

function buildObjectReportPdfCanvases() {
  const width = 1240;
  const height = 1754;
  const margin = 64;
  const canvases = [];
  let canvas;
  let context;
  let y;

  const newPage = () => {
    if (canvas) {
      canvases.push(canvas);
    }
    canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    context = canvas.getContext("2d");
    context.fillStyle = "#fff";
    context.fillRect(0, 0, width, height);
    y = margin;
  };

  const drawLine = (text, font = "500 22px Arial", color = "#202124", indent = 0) => {
    context.font = font;
    context.fillStyle = color;
    const lines = wrapCanvasText(context, text || "—", width - margin * 2 - indent);
    const needed = lines.length * 30 + 8;
    if (y + needed > height - margin) {
      newPage();
    }
    lines.forEach((line) => {
      context.fillText(line, margin + indent, y);
      y += 30;
    });
    y += 8;
  };

  newPage();
  drawLine(`Сводка по объекту: ${appState.currentObject?.object?.name || "Объект"}`, "700 38px Arial");
  drawLine(appState.currentObject?.object?.address || "Адрес не указан", "500 24px Arial", "#606368");
  y += 18;

  getObjectReportSections().slice(1).forEach((section) => {
    drawLine(section.title, "700 30px Arial");
    if (!section.rows.length) {
      drawLine("Нет данных", "500 22px Arial", "#777", 20);
    } else {
      section.rows.forEach((row) => {
        const text = section.headers.map((header, index) => `${header}: ${row[index] || "—"}`).join(" · ");
        drawLine(text, "500 20px Arial", "#202124", 20);
      });
    }
    y += 18;
  });

  canvases.push(canvas);
  return canvases;
}

function downloadObjectReportPdf() {
  const objectName = appState.currentObject?.object?.name || "Объект";
  const blob = createPdfFromCanvases(buildObjectReportPdfCanvases());
  downloadBlob(blob, `${getSafeFileName(`Сводка-${objectName}`)}.pdf`);
}

const INSPECTION_REPORT_COLUMNS = [
  "Номер, марка и место установки огнетушителя",
  "Дата проведения испытания, перезарядки, ремонта; организация, проводившая техобслуживание или ремонт",
  "Выполненные работы",
  "Результаты осмотра и испытания на прочность",
  "Срок следующего планового испытания",
  "Дата проведения перезарядки огнетушителя",
  "Концентрация заряженного ОТВ",
  "Результат осмотра после перезарядки",
  "Дата следующей плановой перезарядки",
  "Должность, фамилия, инициалы и подпись ответственного лица",
];

function getItemValue(item, snakeKey, camelKey) {
  return item?.[snakeKey] || item?.[camelKey] || "";
}

function getInspectionReportTitle(inspection) {
  const objectName = inspection?.object_name || appState.currentObject?.object?.name || appState.contractor.currentObject?.object?.name || "объект";
  const inspectionTitle = getInspectionTitle(inspection || { inspectionType: inspectionTypeSelect?.value });
  return `${inspectionTitle}: ${objectName}`;
}

function getInspectionReportRows(inspection) {
  const items = inspection?.items || [];
  const serviceDate = formatDate(inspection?.completed_at || inspection?.planned_at || inspection?.created_at || new Date().toISOString());
  const serviceOrg = inspection?.contractor_name || appState.contractor.currentObject?.object?.contractor_name || appState.currentUser?.fullName || "Не указано";
  const responsible = inspection?.employee_name || inspectionEmployeeSelect?.value || "";

  return items.map((item) => {
    const number = item.assigned_number || item.assignedNumber || item.number || "";
    const mark = item.name || item.typeMark || item.type_mark || "";
    const serviceText = [serviceDate, serviceOrg].filter(Boolean).join("; ");

    return [
      [[number ? `№ ${number}` : "", mark].filter(Boolean).join(", "), formatInspectionItemFullPlace(item)].filter(Boolean).join("\n") || "Не указано",
      serviceText || "Не указано",
      formatInspectionWorkTypes(item),
      item.result || "Не указано",
      getItemValue(item, "next_planned_test_date", "nextTestDate") || "Не указано",
      getItemValue(item, "recharge_date", "rechargeDate") || "Не указано",
      getItemValue(item, "otv_mark", "otvMark") || "Не указано",
      getItemValue(item, "post_recharge_result", "postRechargeResult") || "Не указано",
      getItemValue(item, "next_recharge_date", "nextRechargeDate") || "Не указано",
      getItemValue(item, "responsible_person", "responsiblePerson") || responsible || "Не указано",
    ];
  });
}

function createCurrentContractorInspectionReport() {
  return {
    title: `${inspectionTypeSelect.value} проверка`,
    contractor_name: appState.contractor.currentObject?.object?.contractor_name || "Подрядчик",
    employee_name: inspectionEmployeeSelect.value,
    completed_at: new Date().toISOString(),
    items: collectContractorInspectionItems(),
  };
}

function getActiveInspectionReport(isContractor = false) {
  return isContractor ? createCurrentContractorInspectionReport() : appState.currentInspection;
}

function ensureInspectionReportRows(inspection) {
  const rows = getInspectionReportRows(inspection);

  if (!rows.length) {
    showSnackbar("В отчете пока нет огнетушителей");
    return null;
  }

  return rows;
}

async function downloadInspectionReportExcel(inspection) {
    const rows = ensureInspectionReportRows(inspection);
    if (!rows) return;
    try { await window.FireExport.excel(getInspectionReportTitle(inspection), [{ title: 'Отчет о проверке', headers: [...INSPECTION_REPORT_COLUMNS], rows }]); }
    catch (error) { showSnackbar(error.message || 'Не удалось сформировать Excel'); }
  }

function downloadInspectionReportPdf(inspection) {
  if (!ensureInspectionReportRows(inspection)) return;
  try {
    const canvases = window.FireInspectionAct.build(inspection, { getInspectionType, getInspectionItemExactPlace, formatInspectionWorkTypes, formatDate });
    const blob = createPdfFromCanvases(canvases, { pageWidth: 842, pageHeight: 595 });
    downloadBlob(blob, `Акт № ${inspection.id} — ${getSafeFileName(getInspectionReportTitle(inspection))}.pdf`);
  } catch (error) {
    showSnackbar(error.message || "Не удалось сформировать PDF");
  }
}

function getInspectionResultByStatus(status) {
  if (status === "broken" || status === "decommissioned") {
    return "Требуется замена";
  }

  if (status === "needs_check") {
    return "Требует перезарядки";
  }

  return "Годный к эксплуатации";
}

function mapExtinguisherToInspection(extinguisher) {
  const manufactureDate = extinguisher.manufacture_date || extinguisher.manufactureDate || extinguisher.release_date || extinguisher.releaseDate || "";
  const typeMark = extinguisher.type_mark || extinguisher.typeMark || extinguisher.name || "";

  return {
    id: extinguisher.id,
    roomId: extinguisher.room_id || "",
    number: extinguisher.number,
    place: formatExtinguisherPlace(extinguisher),
    exactPlace: getExtinguisherExactPlace(extinguisher),
    name: typeMark,
    typeMark,
    placementDate: extinguisher.placement_date || extinguisher.placementDate || "",
    manufacturer: extinguisher.manufacturer || "",
    releaseDate: manufactureDate,
    manufactureDate,
    factoryNumber: extinguisher.factory_number || extinguisher.factoryNumber || "",
    assignedNumber: extinguisher.assigned_number || extinguisher.assignedNumber || extinguisher.number,
    nextRechargeDate: extinguisher.next_recharge_date || extinguisher.nextRechargeDate || "",
    serviceLife: extinguisher.service_life || extinguisher.serviceLife || "",
    responsiblePerson: extinguisher.responsible_person || extinguisher.responsiblePerson || "",
    photoFileIds: Object.hasOwn(extinguisher, "checked") ? photoIds(extinguisher) : [],
    nextTestDate: extinguisher.next_planned_test_date || extinguisher.nextTestDate || "",
    rechargeDate: extinguisher.recharge_date || extinguisher.rechargeDate || "",
    otvMark: extinguisher.otv_mark || extinguisher.otvMark || "",
    postRechargeResult: extinguisher.post_recharge_result || extinguisher.postRechargeResult || "",
    comment: extinguisher.comment || "",
    initialMass: extinguisher.initial_mass || extinguisher.initialMass || "",
    mass: extinguisher.mass || "",
    checkType: getInspectionType({
      inspectionType: extinguisher.checkType || inspectionTypeSelect?.value,
    }),
    workTypes: getInspectionWorkTypes(extinguisher),
    result: extinguisher.result || "",
    checked: Boolean(extinguisher.checked),
    decommissioned: extinguisher.status === "decommissioned",
  };
}

function renderContractorEmployeeSelect() {
  const currentUserName = appState.currentUser?.fullName || appState.currentUser?.full_name || "";
  const fallbackName = appState.contractor.currentObject?.object?.contractor_name || "Сотрудник подрядчика";
  const assigned = appState.currentUser?.accountKind === "employee";
  const options = assigned ? [currentUserName || "Сотрудник подрядчика"] :
    Array.from(new Set([currentUserName, fallbackName].filter(Boolean)));
  inspectionEmployeeSelect.disabled = assigned;

  inspectionEmployeeSelect.innerHTML = options
    .map((name) => `<option>${escapeHtml(name)}</option>`)
    .join("");
}

function updateInspectionRechargeDateVisibility(card) { window.FireInspection.syncWorkFields(card); }

function updateInspectionCardTitle(card) {
  const title = card.querySelector("[data-inspection-card-title]");
  const assignedNumber = card.querySelector("[data-inspection-assigned-number]")?.value.trim();
  const typeMark = card.querySelector("[data-inspection-name]")?.value.trim();

  const place = card.querySelector("[data-ci-location]");
  if (place) {
    const room = card.querySelector("[data-inspection-place]")?.value.trim() || "";
    const detail = card.querySelector("[data-inspection-exact-place]")?.value.trim() || "";
    const duplicate = room.split(",").at(-1).trim().toLocaleLowerCase("ru") === detail.toLocaleLowerCase("ru");
    place.textContent = duplicate ? room : [room, detail].filter(Boolean).join(" · ");
  }
  if (title) {
    title.textContent = formatExtinguisherTitle({
      number: assignedNumber || card.dataset.number || "",
      typeMark,
    });
  }
}

function updateInspectionCardCheckedState(card) {
  const isChecked = card.dataset.checked === "true";
  const marker = card.querySelector("[data-inspection-card-check]");
  card.classList.toggle("is-checked", isChecked);

  if (marker) {
    marker.hidden = !isChecked;
  }
}

function createContractorInspectionCard(data, isOpen = false) {
  const number = data.number || "001";
  const card = document.createElement("article");
  card.className = `inspection-card${isOpen ? " is-open" : ""}`;
  card.dataset.number = number;
  card.dataset.extinguisherId = data.id || "";
  card.dataset.roomId = data.roomId || "";
  card.dataset.initialMass = data.initialMass || "";
  card.dataset.photoFileIds = JSON.stringify(photoIds(data));
  card.dataset.savedPhotoFileIds = card.dataset.photoFileIds;
  card.dataset.decommissioned = data.decommissioned ? "true" : "false";
  card.dataset.checked = data.checked ? "true" : "false";
  card.dataset.savedChecked = card.dataset.checked;
  
  
  window.FireViews.inspectionCard(card, { ...data, workTypes: getInspectionWorkTypes(data) }, isOpen);

  const toggle = card.querySelector(".inspection-card-toggle");
  const body = card.querySelector(".inspection-form");

  toggle.addEventListener("click", () => {
    const nextState = !card.classList.contains("is-open");
    card.classList.toggle("is-open", nextState);
    toggle.setAttribute("aria-expanded", String(nextState));
    body.hidden = !nextState;
    if (nextState) card.scrollIntoView({ block: "start" });
  });

  card.querySelector("[data-ci-jump]").addEventListener("click", () => {
    const works = card.querySelector(".inspection-work-types");
    works.focus({ preventScroll: true });
    works.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  });

  bindContractorPhotoUpload(card.querySelector("[data-contractor-photo-upload]"), data);
  bindDecommissionButton(card.querySelector("[data-decommission-extinguisher]"));
  bindInspectionEditButtons(card);
  card.querySelectorAll("[data-inspection-work-type]").forEach((input) => {
    input.addEventListener("change", () => updateInspectionRechargeDateVisibility(card));
  });
  card.querySelectorAll("[data-inspection-assigned-number], [data-inspection-name]").forEach((input) => {
    input.addEventListener("input", () => updateInspectionCardTitle(card));
  });
  updateInspectionRechargeDateVisibility(card);
  updateInspectionCardTitle(card);
  updateInspectionCardCheckedState(card);

  return card;
}

function renderContractorInspectionList() {
window.FireViews.disposeWithin(inspectionList);
  inspectionList.innerHTML = "";
  const objectData = appState.contractor.currentObject;
  const extinguishers = (objectData?.extinguishers || []).map(mapExtinguisherToInspection);

  if (!objectData) {
    inspectionList.append(createEmptyState("Объект не выбран", "Выберите объект, чтобы начать проверку."));
    return;
  }

  if (!extinguishers.length) {
    inspectionList.append(createEmptyState("Огнетушителей пока нет", "Добавьте новый огнетушитель и завершите проверку, чтобы ввести его в эксплуатацию."));
    return;
  }

  extinguishers.forEach((extinguisher) => {
    inspectionList.append(createContractorInspectionCard(extinguisher));
  });
}

function addContractorInspectionCard() {
  contractorExtinguisherCount += 1;
  const details = getAddExtinguisherDetails();
  const number = details.assignedNumber || String(contractorExtinguisherCount).padStart(3, "0");
  const extinguisher = {
    roomId: details.roomId,
    number,
    place: details.place,
    exactPlace: details.exactPlace,
    name: details.name,
    typeMark: details.typeMark,
    placementDate: details.placementDate,
    manufacturer: details.manufacturer,
    releaseDate: details.releaseDate,
    manufactureDate: details.manufactureDate,
    factoryNumber: details.factoryNumber,
    assignedNumber: details.assignedNumber || number,
    nextRechargeDate: details.nextRechargeDate,
    serviceLife: details.serviceLife,
    responsiblePerson: details.responsiblePerson,
    photoFileIds: JSON.parse(photoUpload.dataset.fileIds || "[]"),
    nextTestDate: "",
    rechargeDate: "",
    otvMark: details.otvMark,
    initialMass: details.mass,
    postRechargeResult: "",
    comment: "",
    mass: "",
    checkType: details.checkType,
    workTypes: [],
    result: "",
  };

  appState.contractor.currentObject = appState.contractor.currentObject || { extinguishers: [] };
  appState.contractor.currentObject.extinguishers = appState.contractor.currentObject.extinguishers || [];
  appState.contractor.currentObject.extinguishers.push(extinguisher);

  inspectionList.querySelector(".empty-state")?.remove();
  const card = createContractorInspectionCard(extinguisher, true);
  inspectionList.append(card);
  saveCurrentContractorInspectionDraft().catch((error) => {
    showSnackbar(error.message);
  });
  addExtinguisherFormFields.querySelectorAll("input").forEach((input) => {
    input.value = "";
  });
  return card;
}

function collectContractorInspectionItems() {
  return Array.from(inspectionList.querySelectorAll(".inspection-card")).map((card) => {
    const getValue = (selector) => card.querySelector(selector)?.value.trim() || "";
    const number = getValue("[data-inspection-assigned-number]") || card.dataset.number;

    const place = getValue("[data-inspection-place]");
    const placeInput = card.querySelector("[data-inspection-place]");
    const originalPlace = card.dataset.originalPlace ?? placeInput?.defaultValue?.trim() ?? '';
    card.dataset.originalPlace = originalPlace;

    return {
      id: card.dataset.extinguisherId || "",
      roomId: place === originalPlace ? card.dataset.roomId || "" : "",
      number,
      place,
      exactPlace: getValue("[data-inspection-exact-place]"),
      name: getValue("[data-inspection-name]"),
      typeMark: getValue("[data-inspection-name]"),
      placementDate: getValue("[data-inspection-placement-date]"),
      manufacturer: getValue("[data-inspection-manufacturer]"),
      releaseDate: getValue("[data-inspection-manufacture-date]"),
      manufactureDate: getValue("[data-inspection-manufacture-date]"),
      factoryNumber: getValue("[data-inspection-factory-number]"),
      assignedNumber: getValue("[data-inspection-assigned-number]") || number,
      nextRechargeDate: getValue("[data-inspection-next-recharge-date]"),
      serviceLife: getValue("[data-inspection-service-life]"),
      responsiblePerson: getValue("[data-inspection-responsible-person]"),
      nextTestDate: getValue("[data-inspection-next-test-date]"),
      rechargeDate: getValue("[data-inspection-recharge-date]"),
      otvMark: getValue("[data-inspection-otv-mark]"),
      postRechargeResult: card.querySelector("[data-inspection-post-recharge-result]")?.disabled ? "" : getValue("[data-inspection-post-recharge-result]"),
      comment: getValue("[data-inspection-comment]"),
      photoFileIds: JSON.parse(card.dataset.photoFileIds || "[]"),
      initialMass: card.dataset.initialMass || "",
      mass: card.querySelector("[data-inspection-mass]")?.disabled ? "" : getValue("[data-inspection-mass]"),
      checkType: inspectionTypeSelect.value,
      workTypes: Array.from(card.querySelectorAll("[data-inspection-work-type]:checked")).map((input) => input.value),
      result: card.querySelector("[data-inspection-result]")?.value || "",
      checked: card.dataset.checked === "true",
      decommissioned: card.dataset.decommissioned === "true",
    };
  });
}

document.querySelectorAll("button[data-client-upload-label]").forEach((button) => {
  const group = button.closest("[data-client-document-group]");
  const input = document.createElement("input");
  input.type = "file";
  input.accept = DOCUMENT_ACCEPT;
  input.className = "file-input-hidden";
  input.hidden = true;
  input.setAttribute("aria-hidden", "true");
  input.tabIndex = -1;
  group.append(input);

  if (!group.querySelector(".upload-hint")) {
    const hint = document.createElement("small");
    hint.className = "upload-hint";
    hint.textContent = "PDF, DOC, DOCX, XLS или XLSX · до 10 МБ";
    group.append(hint);
  }

  button.addEventListener("click", () => input.click());
  input.addEventListener("change", () => {
    try {
      const file = validateLocalFile(input.files?.[0], "document");
      group.querySelector(".document-grid").append(createDocumentItem(button.dataset.clientUploadLabel || "Документ", file));
      input.value = "";
    } catch (error) {
      input.value = "";
      showSnackbar(error.message);
    }
  });
});

bindPhotoCollection(photoUpload, uploadPhotoButton);
bindPhotoUpload(issuePhotoUpload, uploadIssuePhotoButton);

document.querySelectorAll("[data-contractor-photo-upload]").forEach((button) => {
  bindContractorPhotoUpload(button);
});

document.querySelectorAll("[data-decommission-extinguisher]").forEach((button) => {
  bindDecommissionButton(button);
});

renderContractorInspectionList();

addContractorExtinguisherButton.addEventListener("click", () => {
  openAddExtinguisher("contractorInspection");
});

saveObjectButton.addEventListener("click", async () => {
  const payload = collectObjectFormData();

  if (!payload.name) {
    showSnackbar("Введите название объекта");
    showObjectStep(1);
    return;
  }

  saveObjectButton.disabled = true;

  try {
    await apiRequest("/organization/objects.php", {
      method: "POST",
      body: JSON.stringify(payload),
    });

    resetObjectForm();
    await loadDashboard();
    await loadObjects();
    showObjects();
    showSnackbar("Объект добавлен");
  } catch (error) {
    showSnackbar(error.message);
  } finally {
    saveObjectButton.disabled = false;
  }
});

finishContractorInspectionButton.addEventListener("click", async () => {
  const objectId = appState.contractor.currentObjectId;

  if (!objectId) {
    showSnackbar("Сначала выберите объект");
    return;
  }

  finishContractorInspectionButton.disabled = true;

  try {
    for (const card of inspectionList.querySelectorAll(".inspection-card")) {
      const rechargeSelected = Array.from(card.querySelectorAll("[data-inspection-work-type]:checked"))
        .some((input) => input.value === "Перезарядка");
      if (!rechargeSelected) continue;
      const validationError = getInspectionCardValidationError(card);
      if (validationError) {
        card.classList.add("is-open");
        card.querySelector(".inspection-card-toggle")?.setAttribute("aria-expanded", "true");
        card.querySelector(".inspection-form").hidden = false;
        validationError.field.focus();
        throw new Error(validationError.message);
      }
    }
    await uploadPendingInspectionPhotos(objectId);
    const items = collectContractorInspectionItems();

    if (!items.length) {
      throw new Error("Добавьте хотя бы один огнетушитель в проверку");
    }

    const isFullyCompleted = items.every((item) => item.checked);

    if (!isFullyCompleted) {
      await saveCurrentContractorInspectionDraft();
      appState.contractor.currentObjectId = null;
      appState.contractor.currentObject = null;
      await loadContractorDashboard();
      showObjects();
      showModal(
        "Проверка завершена не полностью",
        "Не все огнетушители отмечены галочкой. Проверка сохранена со статусом «В работе», выгрузка документов пока недоступна."
      );
      return;
    }

    await apiRequest("/contractor/inspections.php", {
      method: "POST",
      body: JSON.stringify({
        objectId,
        employeeName: inspectionEmployeeSelect.value,
        inspectionType: inspectionTypeSelect.value,
        comment: document.querySelector("#inspectionSummaryComment").value.trim(),
        items,
      }),
    });

    delete appState.contractor.inspectionDrafts[objectId];
    appState.contractor.currentObjectId = null;
    appState.contractor.currentObject = null;
    await loadContractorDashboard();
    showObjects();
    showModal("Проверка завершена", "Результаты сохранены и уже доступны организации в истории проверок объекта.");
  } catch (error) {
    showSnackbar(error.message);
  } finally {
    finishContractorInspectionButton.disabled = false;
  }
});

// Use only the active object’s saved equipment and inspection data. There is no calendar endpoint.
window.FireCalendarSource = (objectId) => {
  const data = appState.currentObject;
  if (!objectId || !data || Number(data.object?.id) !== Number(objectId) ||
      !objectSummaryScreen.classList.contains('is-active') || objectSummaryScreen.classList.contains('is-editing')) return;
  return { objectId, inspections: data.inspections || [], extinguishers: data.extinguishers || [] };
};

window.FireQrBridge = {
  context() {
    const screen = objectSummaryScreen.classList.contains('is-active') ? 'object'
      : extinguisherDetailScreen.classList.contains('is-active') ? 'extinguisher'
      : contractorInspectionScreen.classList.contains('is-active') ? 'inspection' : 'other';
    const source = screen === 'inspection' ? appState.contractor.currentObject : appState.currentObject;
    return {
      screen, editing: objectSummaryScreen.classList.contains('is-editing'), role: getAccountType(),
      objectId: source?.object?.id ? Number(source.object.id) : null,
      objectName: source?.object?.name || '',
      items: (screen === 'inspection' ? collectContractorInspectionItems() : source?.extinguishers || []).map(item => ({ id: Number(item.id), number: item.assignedNumber || item.number || '', name: item.type_mark || item.name || '', factoryNumber: item.factoryNumber || item.factory_number || '', checked: Boolean(item.checked) })),
      current: screen === 'extinguisher' && appState.currentExtinguisher
        ? { id: Number(appState.currentExtinguisher.id), number: appState.currentExtinguisher.number || '' } : null,
    };
  },
  async open(target) {
    if (contractorInspectionScreen.classList.contains('is-active')) {
      await saveCurrentContractorInspectionDraft();
      if (Number(appState.contractor.currentObjectId) === Number(target.objectId)) {
        const card = Array.from(inspectionList.querySelectorAll('.inspection-card')).find(item => Number(item.dataset.extinguisherId) === Number(target.extinguisherId));
        if (card) {
          card.classList.add('is-open');
          card.querySelector('.inspection-card-toggle').setAttribute('aria-expanded', 'true');
          card.querySelector('.inspection-form').hidden = false;
          card.scrollIntoView({ block: 'start', behavior: 'smooth' });
          return;
        }
      }
    }
    const role = appState.currentUser?.role;
    if (!role) throw new Error('Войдите в аккаунт.');
    const data = await apiRequest('/' + role + '/object.php?id=' + encodeURIComponent(target.objectId));
    if (!(data.extinguishers || []).some(item => Number(item.id) === Number(target.extinguisherId))) throw new Error('Огнетушитель не найден на объекте.');
    appState.currentObjectId = target.objectId;
    appState.currentObject = data;
    if (role === 'contractor') {
      appState.contractor.currentObjectId = target.objectId;
      appState.contractor.currentObject = data;
    }
    renderObjectSummary();
    setObjectEditMode(false);
    setSummaryTab('structure');
    openExtinguisherDetail(target.extinguisherId);
    window.scrollTo({ top: 0, behavior: 'instant' });
  },
};
window.FireNavigation = {
  role: getAccountType,
  async resumeInspection(objectId) {
    if (getAccountType() !== 'contractor' || !/^\d+$/.test(String(objectId)) || Number(objectId) < 1) return;
    await openContractorObject(objectId, {resume:true});
  },
  async navigate(key) {
    if (document.querySelector('#contractorInspectionScreen.is-active')) {
      try { await saveCurrentContractorInspectionDraft(); }
      catch (error) { showSnackbar(error.message); return; }
    }
    if (key === 'dashboard') showDashboard();
    if (key === 'summary') showSummary();
    if (key === 'account') showAccount();
    if (key === 'objects') getAccountType() === 'contractor' ? showContractorObjectSelect() : showObjects();
    window.scrollTo({ top: 0, behavior: 'instant' });
  },
};
window.dispatchEvent(new Event('fire:runtime-ready'));
window.addEventListener('hashchange', readPasswordResetLink);
restoreSession().then(readPasswordResetLink);
