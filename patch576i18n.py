import io, json
I18 = '/downloads/w/aio/build/i18n.js'
def load(p): return io.open(p, encoding='utf-8').read()
def save(p, x): io.open(p,'w',encoding='utf-8').write(x)

T = {
 "Continue with Pi": {
  "it": "Continua con Pi", "fr": "Continuer avec Pi", "zh": "使用 Pi 继续", "ko": "Pi로 계속하기",
  "hi": "Pi से जारी रखें", "ru": "Продолжить с Pi", "pt": "Continuar com Pi", "es": "Continuar con Pi"},
 "Email or username": {
  "it": "Email o nome utente", "fr": "E-mail ou nom d'utilisateur", "zh": "邮箱或用户名", "ko": "이메일 또는 사용자 이름",
  "hi": "ईमेल या उपयोगकर्ता नाम", "ru": "Почта или имя пользователя", "pt": "E-mail ou usuário", "es": "Correo o usuario"},
 "Follow to see their projects.": {
  "it": "Segui per vedere i suoi progetti.", "fr": "Suivez-le pour voir ses projets.", "zh": "关注后即可看到其项目。",
  "ko": "팔로우하면 프로젝트를 볼 수 있습니다.", "hi": "उनके प्रोजेक्ट देखने के लिए फ़ॉलो करें।",
  "ru": "Подпишитесь, чтобы видеть проекты.", "pt": "Siga para ver os projetos.", "es": "Síguelo para ver sus proyectos."},
 "Make my profile public": {
  "it": "Rendi pubblico il mio profilo", "fr": "Rendre mon profil public", "zh": "公开我的个人资料",
  "ko": "내 프로필 공개하기", "hi": "मेरी प्रोफ़ाइल सार्वजनिक करें", "ru": "Сделать профиль открытым",
  "pt": "Tornar meu perfil público", "es": "Hacer público mi perfil"},
 "Public profile": {
  "it": "Profilo pubblico", "fr": "Profil public", "zh": "公开个人资料", "ko": "공개 프로필",
  "hi": "सार्वजनिक प्रोफ़ाइल", "ru": "Открытый профиль", "pt": "Perfil público", "es": "Perfil público"},
 "Public profile: ON (tap to make it private)": {
  "it": "Profilo pubblico: ATTIVO (tocca per renderlo privato)", "fr": "Profil public : ACTIVÉ (appuyez pour le rendre privé)",
  "zh": "公开个人资料：已开启（点击设为私密）", "ko": "공개 프로필: 켜짐 (눌러서 비공개로)",
  "hi": "सार्वजनिक प्रोफ़ाइल: चालू (निजी करने के लिए टैप करें)", "ru": "Открытый профиль: ВКЛ (нажмите, чтобы скрыть)",
  "pt": "Perfil público: ATIVADO (toque para tornar privado)", "es": "Perfil público: ACTIVADO (toca para hacerlo privado)"},
 "Public. Anyone signed in sees your name, bio, projects and counts.": {
  "it": "Pubblico. Chiunque abbia effettuato l'accesso vede nome, bio, progetti e numeri.",
  "fr": "Public. Toute personne connectée voit votre nom, votre bio, vos projets et vos chiffres.",
  "zh": "公开。任何已登录的人都能看到你的名字、简介、项目和数字。",
  "ko": "공개. 로그인한 사람은 누구나 이름, 소개, 프로젝트, 숫자를 볼 수 있습니다.",
  "hi": "सार्वजनिक। साइन इन किया हुआ कोई भी व्यक्ति आपका नाम, बायो, प्रोजेक्ट और आँकड़े देख सकता है।",
  "ru": "Открыто. Любой вошедший видит имя, описание, проекты и цифры.",
  "pt": "Público. Qualquer pessoa com sessão iniciada vê o seu nome, bio, projetos e números.",
  "es": "Público. Cualquiera que haya iniciado sesión ve tu nombre, tu bio, tus proyectos y tus cifras."},
 "Anyone signed in sees your name, bio, projects and counts. Turn it off to keep them private.": {
  "it": "Chiunque abbia effettuato l'accesso vede il tuo nome, la tua bio, i tuoi progetti e i tuoi numeri. Disattivalo per tenerli privati.",
  "fr": "Toute personne connectée voit votre nom, votre bio, vos projets et vos chiffres. Désactivez-le pour les garder privés.",
  "zh": "任何已登录的人都能看到你的名字、简介、项目和数字。关闭后即可保持私密。",
  "ko": "로그인한 사람은 누구나 이름, 소개, 프로젝트, 숫자를 볼 수 있습니다. 끄면 비공개로 유지됩니다.",
  "hi": "साइन इन किया हुआ कोई भी व्यक्ति आपका नाम, बायो, प्रोजेक्ट और आँकड़े देख सकता है। निजी रखने के लिए इसे बंद करें।",
  "ru": "Любой вошедший видит ваше имя, описание, проекты и цифры. Отключите, чтобы скрыть их.",
  "pt": "Qualquer pessoa com sessão iniciada vê o seu nome, a sua bio, os seus projetos e os seus números. Desative para os manter privados.",
  "es": "Cualquiera que haya iniciado sesión ve tu nombre, tu bio, tus proyectos y tus cifras. Desactívalo para mantenerlos privados."},
 "This account is private": {
  "it": "Questo account è privato", "fr": "Ce compte est privé", "zh": "此账号为私密", "ko": "비공개 계정입니다",
  "hi": "यह खाता निजी है", "ru": "Этот аккаунт закрыт", "pt": "Esta conta é privada", "es": "Esta cuenta es privada"},
 "That email does not look right.": {
  "it": "Questa email non sembra giusta.", "fr": "Cet e-mail ne semble pas correct.", "zh": "这个邮箱看起来不对。",
  "ko": "이 이메일이 올바르지 않습니다.", "hi": "यह ईमेल सही नहीं लग रहा।", "ru": "Похоже, почта указана неверно.",
  "pt": "Este e-mail não parece certo.", "es": "Ese correo no parece correcto."},
 "Type your password.": {
  "it": "Scrivi la password.", "fr": "Saisissez votre mot de passe.", "zh": "请输入密码。", "ko": "비밀번호를 입력하세요.",
  "hi": "अपना पासवर्ड लिखें।", "ru": "Введите пароль.", "pt": "Digite sua senha.", "es": "Escribe tu contraseña."},
 "Password must be at least 6 characters.": {
  "it": "La password deve avere almeno 6 caratteri.", "fr": "Le mot de passe doit faire au moins 6 caractères.",
  "zh": "密码至少 6 个字符。", "ko": "비밀번호는 6자 이상이어야 합니다.", "hi": "पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।",
  "ru": "Пароль должен быть не короче 6 символов.", "pt": "A senha precisa ter pelo menos 6 caracteres.",
  "es": "La contraseña debe tener al menos 6 caracteres."},
 "That email already has an account. Tap Sign in instead.": {
  "it": "Questa email ha già un account. Tocca Accedi.", "fr": "Cet e-mail a déjà un compte. Appuyez sur Se connecter.",
  "zh": "该邮箱已有账号。请点击“登录”。", "ko": "이 이메일에는 이미 계정이 있습니다. ‘로그인’을 누르세요.",
  "hi": "इस ईमेल पर पहले से खाता है। इसके बजाय ‘साइन इन’ दबाएँ।", "ru": "На эту почту уже есть аккаунт. Нажмите «Войти».",
  "pt": "Este e-mail já tem uma conta. Toque em Entrar.", "es": "Ese correo ya tiene una cuenta. Toca Iniciar sesión."},
 "Wrong email or password.": {
  "it": "Email o password sbagliati.", "fr": "E-mail ou mot de passe incorrect.", "zh": "邮箱或密码错误。",
  "ko": "이메일 또는 비밀번호가 틀렸습니다.", "hi": "ईमेल या पासवर्ड गलत है।", "ru": "Неверная почта или пароль.",
  "pt": "E-mail ou senha errados.", "es": "Correo o contraseña incorrectos."},
 "Too many tries. Wait a few minutes and try again.": {
  "it": "Troppi tentativi. Aspetta qualche minuto e riprova.", "fr": "Trop de tentatives. Attendez quelques minutes et réessayez.",
  "zh": "尝试次数过多。请等几分钟再试。", "ko": "시도가 너무 많습니다. 몇 분 뒤 다시 해보세요.",
  "hi": "बहुत ज़्यादा कोशिशें। कुछ मिनट रुककर फिर कोशिश करें।", "ru": "Слишком много попыток. Подождите несколько минут.",
  "pt": "Tentativas demais. Espere alguns minutos e tente de novo.", "es": "Demasiados intentos. Espera unos minutos e inténtalo otra vez."},
 "No connection. Check your internet and try again.": {
  "it": "Nessuna connessione. Controlla internet e riprova.", "fr": "Pas de connexion. Vérifiez votre internet et réessayez.",
  "zh": "没有网络连接。请检查网络后重试。", "ko": "연결이 없습니다. 인터넷을 확인하고 다시 해보세요.",
  "hi": "कनेक्शन नहीं है। इंटरनेट जाँचकर फिर कोशिश करें।", "ru": "Нет соединения. Проверьте интернет и повторите.",
  "pt": "Sem conexão. Verifique a internet e tente de novo.", "es": "Sin conexión. Revisa tu internet e inténtalo otra vez."},
 "Email sign-in is not turned on yet. Use Google for now.": {
  "it": "L'accesso con email non è ancora attivo. Per ora usa Google.", "fr": "La connexion par e-mail n'est pas encore active. Utilisez Google pour l'instant.",
  "zh": "邮箱登录尚未开启。请先用 Google。", "ko": "이메일 로그인이 아직 켜지지 않았습니다. 지금은 Google을 사용하세요.",
  "hi": "ईमेल साइन-इन अभी चालू नहीं है। फ़िलहाल Google इस्तेमाल करें।", "ru": "Вход по почте пока не включён. Пользуйтесь Google.",
  "pt": "O login por e-mail ainda não está ativo. Use o Google por enquanto.", "es": "El acceso con correo aún no está activo. Usa Google por ahora."},
 "This account is disabled.": {
  "it": "Questo account è disattivato.", "fr": "Ce compte est désactivé.", "zh": "此账号已被停用。",
  "ko": "이 계정은 사용할 수 없습니다.", "hi": "यह खाता बंद है।", "ru": "Этот аккаунт отключён.",
  "pt": "Esta conta está desativada.", "es": "Esta cuenta está desactivada."},
}
block = ('\n/* v576: sign-in and profile strings for the eight extra languages */\n;(function(){var P=' + json.dumps(T, ensure_ascii=False) +
         ';try{Object.keys(P).forEach(function(en){Object.keys(P[en]).forEach(function(l){var d=window.__bzI18N&&window.__bzI18N.D&&window.__bzI18N.D[l];if(d&&!d[en])d[en]=P[en][l];});});}catch(e){}})();\n')
i = load(I18)
assert 'v576: sign-in and profile strings' not in i
save(I18, i.rstrip('\n') + '\n' + block)
print('i18n.js appended', len(T), 'keys x 8 languages')
