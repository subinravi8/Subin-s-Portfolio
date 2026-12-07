import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, Github, BookOpen, ShieldAlert, CheckCircle, Code, Eye, X, Terminal, Lock, Shield, Server, Users, AlertTriangle } from "lucide-react";

interface Project {
  id: string;
  title: string;
  category: string;
  tech: string[];
  description: string;
  mockupType: "android" | "phishing" | "pokemon" | "flappy" | "cybersec";
  caseStudy: {
    threatModel?: string;
    methodology: string[];
    vulnerabilityFound?: string;
    remediationCode?: string;
    outcome: string;
  };
  demoUrl?: string;
  githubUrl?: string;
}

const projectsData: Project[] = [
  {
    id: "insecurebank",
    title: "Security Hardening of InsecureBankv2 – Android Application Security",
    category: "Android Security",
    tech: ["Java", "Android Studio", "Python (Flask)", "SQLite", "Burp Suite", "Kali Linux", "OWASP Top 10", "Git & GitHub"],
    description: "Security is not just about identifying vulnerabilities—it's about eliminating them through secure design and implementation. Recently, I performed a comprehensive security assessment of the intentionally vulnerable InsecureBankv2 Android application and implemented security controls to mitigate multiple critical vulnerabilities across both the Android client and the backend server.",
    mockupType: "android",
    caseStudy: {
      threatModel: "Threat vector includes insecure client-side logging, parameter tampering on Flask server-side API, cleartext SQL storage, and vulnerability to Cross-Site Scripting (XSS).",
      methodology: [
        "Mitigated SQL Injection using parameterized queries.",
        "Prevented Cross-Site Scripting (XSS) through input validation and output encoding.",
        "Improved authentication and session management.",
        "Secured sensitive data handling and credential storage.",
        "Hardened backend configurations following secure coding standards.",
        "Refactored insecure components using OWASP secure coding best practices."
      ],
      vulnerabilityFound: "Identified dynamic SQL queries, unsafe payload evaluation without sanitization, and unencrypted local Android SQLite database access.",
      remediationCode: `// SECURED DATABASE IMPLEMENTATION WITH PARAMETERIZED SQL QUERIES\nString query = "SELECT * FROM users WHERE username = ? AND password = ?";\nPreparedStatement pstmt = connection.prepareStatement(query);\npstmt.setString(1, username);\npstmt.setString(2, hashedPassword);\nResultSet rs = pstmt.executeQuery();`,
      outcome: "Through this work, I gained hands-on experience in secure software development, vulnerability remediation, defensive programming, and Android application security. It reinforced the importance of integrating security throughout the software development lifecycle rather than treating it as an afterthought."
    },
    demoUrl: "#",
    githubUrl: "https://github.com/subinravi8/InsecureBankv2-Security-Hardening.git"
  },
  {
    id: "phishing",
    title: "End-to-End Phishing Kill Chain Simulation",
    category: "Red Team Assessment",
    tech: ["GoPhish", "Ubuntu Server", "Python (Paramiko)", "SMTP Configuration", "SSH / Bash", "DNS records"],
    description: "Built and simulated an intensive, multi-phase End-to-End Phishing Kill Chain operation. Recreated a real-world Red Team lifecycle mimicking a real attacker workflow: from target reconnaissance to phishing email execution, credential harvesting, and automated post-exploitation SSH pivoting.",
    mockupType: "phishing",
    caseStudy: {
      threatModel: "Compromise of enterprise Active Directory or local employee accounts through highly targeted spear-phishing campaigns, leading to server-side post-exploitation lateral movement.",
      methodology: [
        "Phase 1: Reconnaissance – OSINT gathering of target corporate directories.",
        "Phase 2: Infrastructure – Configured GoPhish, set up SMTP servers, custom cloned landing pages, and analyzed SPF/DKIM/DMARC DNS records.",
        "Phase 3: Execution – Launched an action-oriented password expiration email alert campaign.",
        "Phase 4: Harvesting – Intercepted user input fields on a cloned Office 365 login screen.",
        "Phase 5: Post-Exploitation – Triggered automated SSH credential verification using Paramiko to verify pivot success.",
        "Phase 6: Reporting – Created full metrics, threat diagrams, and defensive MFA recommendations."
      ],
      vulnerabilityFound: "Captured cleartext employee login credentials due to basic security posture and lack of secure FIDO2/WebAuthn hardware tokens.",
      remediationCode: `# HARDEN ALL MAIL FLOW DIRECTIVES\n# Enforce strict domain controls to prevent typosquatting and spoofed SMTP headers\nDKIM_SIGNING=true\nSPF_ENTRY="v=spf1 include:_spf.google.com -all"\nDMARC_ENTRY="v=DMARC1; p=reject; pct=100;"`,
      outcome: "Successfully harvested mock victim credentials and automated lateral server compromises, producing robust technical metrics to guide active corporate defense strategies."
    },
    demoUrl: "#",
    githubUrl: "https://github.com/subinravi8/phishing-kill-chain.git"
  },
  {
    id: "cybersec-framework",
    title: "Cybersecurity Framework for Small Businesses",
    category: "Defense-in-Depth Assessment",
    tech: ["UFW", "Fail2Ban", "ClamAV", "OpenVAS / GVM", "OpenSSH", "Kali Linux", "Bash", "Access Management (PoLP)"],
    description: "Designed and implemented a cost-effective, layered cybersecurity framework for a small IT services company using open-source tools. Secured remote server systems against ransomware, phishing, brute-force, insider threats, and DoS attacks in a virtualized lab environment.",
    mockupType: "cybersec",
    caseStudy: {
      threatModel: "Threat vectors target unsecured remote SSH access ports, brute-force attempts, endpoint malware introduction, unauthorized internal access to corporate salaries/clients lists, and lacks automated vulnerability scanning.",
      methodology: [
        "Access Control: Configured department-based Ubuntu server accounts enforcing the Principle of Least Privilege (PoLP).",
        "Brute Force Protection: Calibrated Fail2Ban logs auditing SSH authentication failures to trigger automatic IP blocks.",
        "Firewall Hardening: Deployed Uncomplicated Firewall (UFW) incoming denials and configured connection rate limiting.",
        "Endpoint Protection: Implemented ClamAV malware signatures database and validated detection using EICAR standards.",
        "Vulnerability Auditing: Set up Greenbone Vulnerability Management (GVM) and executed Full and Fast server scans."
      ],
      vulnerabilityFound: "Identified high-severity outdated/EOL scanning engines and SSH remote terminal configurations supporting weak MAC/cipher algorithms.",
      remediationCode: `# HARDEN REMOTE SSH CONFIGURATION\n# In /etc/ssh/sshd_config, restrict weak MACs & disable root login\nPermitRootLogin no\nMaxAuthTries 3\nMACs hmac-sha2-512-etm@openssh.com,hmac-sha2-256-etm@openssh.com`,
      outcome: "Successfully established a production-ready, zero-cost cybersecurity framework for a small business environment. Effectively mitigated brute-force and malware execution risks with automated controls."
    },
    demoUrl: "#",
    githubUrl: "https://github.com/subinravi8/CyberSecurity-Framework-For-Small-Business.git"
  }
];

function InsecureBankWriteUp() {
  const [activeFix, setActiveFix] = useState<number>(1);

  return (
    <div className="flex flex-col gap-8 text-brand-charcoal">
      {/* Executive Summary Phases */}
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { phase: "Discovery", desc: "Identifying flaws via static/dynamic checks" },
            { phase: "Exploitation", desc: "Proving impact using Burp, ADB, etc." },
            { phase: "Remediation", desc: "Implementing cryptographic/code fixes" },
            { phase: "Verification", desc: "Retesting to confirm resolution" }
          ].map((item, i) => (
            <div key={i} className="border border-brand-border bg-brand-card p-3 flex flex-col gap-1">
              <span className="font-mono text-[10px] text-brand-red font-bold uppercase">{item.phase}</span>
              <p className="text-[11px] text-brand-gray leading-snug">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Threat Vector Table */}
      <div className="flex flex-col gap-3">
        <h4 className="font-sans text-sm font-bold text-brand-charcoal uppercase tracking-wider flex items-center gap-1.5 border-b border-brand-border pb-1">
          <ShieldAlert className="w-4 h-4 text-brand-red" />
          🧠 Threat Vector & Model
        </h4>
        <div className="overflow-x-auto border border-brand-border">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="bg-brand-charcoal text-white border-b border-brand-border">
                <th className="p-2.5 font-bold">Threat Vector</th>
                <th className="p-2.5 font-bold">Description</th>
                <th className="p-2.5 font-bold">Impact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {[
                { vec: "Insecure Direct Object Reference (IDOR)", desc: "Lack of ownership validation on money transfer API", imp: "Critical", impColor: "text-red-600 bg-red-50 border-red-200" },
                { vec: "Broken Authorization", desc: "Password change without current password verification", imp: "Critical", impColor: "text-red-600 bg-red-50 border-red-200" },
                { vec: "Hardcoded Cryptographic Key", desc: "AES key embedded in source code", imp: "High", impColor: "text-amber-600 bg-amber-50 border-amber-200" },
                { vec: "Zero-IV Initialization Vector", desc: "Static IV (0x00...) used for all encryptions", imp: "High", impColor: "text-amber-600 bg-amber-50 border-amber-200" },
                { vec: "Cleartext Credential Transmission", desc: "Passwords sent over HTTP (no TLS)", imp: "Medium", impColor: "text-yellow-600 bg-yellow-50 border-yellow-200" },
                { vec: "Insecure Logging", desc: "Sensitive data printed to Logcat", imp: "Medium", impColor: "text-yellow-600 bg-yellow-50 border-yellow-200" }
              ].map((row, i) => (
                <tr key={i} className="bg-brand-bg hover:bg-brand-card transition-colors">
                  <td className="p-2.5 font-bold text-brand-charcoal">{row.vec}</td>
                  <td className="p-2.5 text-brand-gray">{row.desc}</td>
                  <td className="p-2.5">
                    <span className={`px-2 py-0.5 border text-[10px] font-bold uppercase rounded-none inline-block ${row.impColor}`}>
                      {row.imp}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Engineering Methodology */}
      <div className="flex flex-col gap-3">
        <h4 className="font-sans text-sm font-bold text-brand-charcoal uppercase tracking-wider flex items-center gap-1.5 border-b border-brand-border pb-1">
          <Terminal className="w-4 h-4 text-brand-red" />
          🛠️ Engineering Methodology
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border border-brand-border p-4 bg-brand-card">
            <span className="font-mono text-xs font-black text-brand-charcoal block mb-2">1. DISCOVERY PHASE</span>
            <ul className="list-disc list-inside text-xs text-brand-gray flex flex-col gap-1.5 pl-1">
              <li><strong className="text-brand-charcoal">Static Analysis:</strong> Decompiled the APK using jadx to identify hardcoded secrets and exposed endpoints.</li>
              <li><strong className="text-brand-charcoal">Dynamic Analysis:</strong> Intercepted client-server communication using BurpSuite proxying.</li>
              <li><strong className="text-brand-charcoal">Database Inspection:</strong> Analyzed SQLite databases (<code className="bg-brand-bg px-1 py-0.5 border text-brand-red">mydb.db</code>) to map SQL vulnerabilities.</li>
            </ul>
          </div>
          <div className="border border-brand-border p-4 bg-brand-card">
            <span className="font-mono text-xs font-black text-brand-charcoal block mb-2">2. EXPLOITATION PHASE</span>
            <ul className="list-disc list-inside text-xs text-brand-gray flex flex-col gap-1.5 pl-1">
              <li><strong className="text-brand-charcoal">IDOR Exploit:</strong> Parameter tampering on <code className="bg-brand-bg px-1 py-0.5 border text-brand-red">from_acc</code> to transfer other users' funds.</li>
              <li><strong className="text-brand-charcoal">Password Hijack:</strong> Bypassed credential verification using parameter manipulation on Flask APIs.</li>
              <li><strong className="text-brand-charcoal">Crypto Extraction:</strong> Successfully recovered hardcoded key and zero-IV from <code className="bg-brand-bg px-1 py-0.5 border text-brand-red">CryptoClass.java</code>.</li>
            </ul>
          </div>
        </div>

        {/* Remediation Summary Grid */}
        <div className="mt-3">
          <span className="font-mono text-[11px] font-bold text-brand-gray uppercase tracking-wider block mb-2">3. REMEDIATION PHASE MATRIX</span>
          <div className="overflow-x-auto border border-brand-border">
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="bg-brand-bg text-brand-charcoal border-b border-brand-border">
                  <th className="p-2 font-bold">Vulnerability</th>
                  <th className="p-2 font-bold">Fix Applied</th>
                  <th className="p-2 font-bold">Technology</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border bg-brand-card text-brand-gray">
                <tr>
                  <td className="p-2 font-bold text-brand-charcoal">IDOR</td>
                  <td className="p-2">Added ownership validation query</td>
                  <td className="p-2">Python / Flask</td>
                </tr>
                <tr>
                  <td className="p-2 font-bold text-brand-charcoal">Password Hijack</td>
                  <td className="p-2">Implemented current password verification</td>
                  <td className="p-2">Python / Flask</td>
                </tr>
                <tr>
                  <td className="p-2 font-bold text-brand-charcoal">Hardcoded Crypto</td>
                  <td className="p-2">Android Keystore API system</td>
                  <td className="p-2">Android / Java</td>
                </tr>
                <tr>
                  <td className="p-2 font-bold text-brand-charcoal">Zero-IV</td>
                  <td className="p-2">SecureRandom dynamic IV generation</td>
                  <td className="p-2">Android / Java</td>
                </tr>
                <tr>
                  <td className="p-2 font-bold text-brand-charcoal">SQL Injection</td>
                  <td className="p-2">Parameterized queries & SQLAlchemy ORM</td>
                  <td className="p-2">Python / Flask</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Remediation Code Patch Blueprint with Tabs */}
      <div className="flex flex-col gap-3">
        <h4 className="font-sans text-sm font-bold text-brand-charcoal uppercase tracking-wider flex items-center gap-1.5 border-b border-brand-border pb-1">
          <Code className="w-4 h-4 text-brand-red" />
          🔐 Remediation & Patch Blueprint
        </h4>
        
        {/* Tab Buttons */}
        <div className="flex border border-brand-border bg-brand-bg p-1">
          {[
            { id: 1, label: "Fix 1: IDOR" },
            { id: 2, label: "Fix 2: Broken Auth" },
            { id: 3, label: "Fix 3: Hardware Crypt" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFix(tab.id)}
              className={`flex-1 py-1.5 text-xs font-bold font-mono tracking-tight transition-colors cursor-pointer text-center ${
                activeFix === tab.id
                  ? "bg-brand-charcoal text-white"
                  : "text-brand-gray hover:text-brand-charcoal"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="border border-brand-border p-4 bg-brand-card">
          {activeFix === 1 && (
            <div className="flex flex-col gap-4">
              <div>
                <span className="font-sans text-xs font-bold text-brand-charcoal block mb-1">Fix 1 – Mitigating IDOR (Money Transfer API)</span>
                <p className="text-xs text-brand-gray">Ensured absolute account ownership is verified before deducting balances, preventing arbitrary transaction triggers.</p>
              </div>
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <span className="font-mono text-[10px] text-red-600 bg-red-50 border border-red-100 px-2 py-0.5 block mb-1 uppercase font-bold">Vulnerable Code (Original - Python)</span>
                  <div className="bg-brand-charcoal text-zinc-300 p-3 font-mono text-[10px] overflow-x-auto whitespace-pre leading-relaxed">
{`@app.route('/dotransfer', methods=['POST'])
def dotransfer():
    user = request.form['username']
    from_acc = request.form['from_acc']
    # No ownership check – any account can be used
    from_account = Account.query.filter(Account.account_number == from_acc).first()
    from_account.balance -= int(amount)`}
                  </div>
                </div>
                <div>
                  <span className="font-mono text-[10px] text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 block mb-1 uppercase font-bold">Secure Code (Patched - Python)</span>
                  <div className="bg-brand-charcoal text-zinc-300 p-3 font-mono text-[10px] overflow-x-auto whitespace-pre leading-relaxed">
{`@app.route('/dotransfer', methods=['POST'])
def dotransfer():
    user = request.form['username']
    from_acc = request.form['from_acc']
    
    # ★ Ownership Check – Kills IDOR ★
    account = Account.query.filter(
        Account.account_number == from_acc, 
        Account.user == user
    ).first()
    if not account:
        return jsonify({"message": "Invalid transaction request", "status": "failed"})
    
    from_account = Account.query.filter(Account.account_number == from_acc).first()
    from_account.balance -= int(amount)`}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeFix === 2 && (
            <div className="flex flex-col gap-4">
              <div>
                <span className="font-sans text-xs font-bold text-brand-charcoal block mb-1">Fix 2 – Mitigating Password Hijacking (Broken Authorization)</span>
                <p className="text-xs text-brand-gray">Enforced current password authentication checks prior to updating security credentials in the database.</p>
              </div>
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <span className="font-mono text-[10px] text-red-600 bg-red-50 border border-red-100 px-2 py-0.5 block mb-1 uppercase font-bold">Vulnerable Code (Original - Python)</span>
                  <div className="bg-brand-charcoal text-zinc-300 p-3 font-mono text-[10px] overflow-x-auto whitespace-pre leading-relaxed">
{`@app.route('/changepassword', methods=['POST'])
def changePassword():
    user = request.form['username']
    new_pass = request.form['newpassword']
    # No current password verification
    u = User.query.filter(User.username == user).first()
    u.password = new_pass`}
                  </div>
                </div>
                <div>
                  <span className="font-mono text-[10px] text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 block mb-1 uppercase font-bold">Secure Code (Patched - Python)</span>
                  <div className="bg-brand-charcoal text-zinc-300 p-3 font-mono text-[10px] overflow-x-auto whitespace-pre leading-relaxed">
{`@app.route('/changepassword', methods=['POST'])
def changePassword():
    user = request.form.get('username')
    old_pass = request.form.get('oldPassword')
    new_pass = request.form.get('newpassword')
    
    # ★ Current Password Verification ★
    u = User.query.filter(User.username == user).first()
    if not u or u.password != old_pass:
        return jsonify({"message": "Incorrect current password", "status": "failed"}), 401
    
    u.password = new_pass`}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeFix === 3 && (
            <div className="flex flex-col gap-4">
              <div>
                <span className="font-sans text-xs font-bold text-brand-charcoal block mb-1">Fix 3 – Remediation of Hardcoded Cryptographic Key & Zero-IV</span>
                <p className="text-xs text-brand-gray">Replaced hardcoded keys with the device-unique Hardware-backed Android Keystore system and implemented secure randomized IVs.</p>
              </div>
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <span className="font-mono text-[10px] text-red-600 bg-red-50 border border-red-100 px-2 py-0.5 block mb-1 uppercase font-bold">Vulnerable Code (Original - Java)</span>
                  <div className="bg-brand-charcoal text-zinc-300 p-3 font-mono text-[10px] overflow-x-auto whitespace-pre leading-relaxed">
{`public class CryptoClass {
    String key = "This is the super secret key 123";  // ← Hardcoded!
    byte[] ivBytes = {0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0};  // ← Zero-IV!
}`}
                  </div>
                </div>
                <div>
                  <span className="font-mono text-[10px] text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 block mb-1 uppercase font-bold">Secure Code (Patched - Java)</span>
                  <div className="bg-brand-charcoal text-zinc-300 p-3 font-mono text-[10px] overflow-x-auto whitespace-pre leading-relaxed">
{`public class CryptoClass {
    private static final String KEY_ALIAS = "BankSecureKey";
    
    private static SecretKey getSecretKey() throws Exception {
        KeyStore keyStore = KeyStore.getInstance("AndroidKeyStore");
        keyStore.load(null);
        
        if (!keyStore.containsAlias(KEY_ALIAS)) {
            KeyGenerator keyGen = KeyGenerator.getInstance(
                KeyProperties.KEY_ALGORITHM_AES, "AndroidKeyStore");
            keyGen.init(new KeyGenParameterSpec.Builder(KEY_ALIAS,
                KeyProperties.PURPOSE_ENCRYPT | KeyProperties.PURPOSE_DECRYPT)
                .setBlockModes(KeyProperties.BLOCK_MODE_CBC)
                .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_PKCS7)
                .build());
            keyGen.generateKey();
        }
        return (SecretKey) keyStore.getKey(KEY_ALIAS, null);
    }
    
    public String aesEncryptedString(String plainText) throws Exception {
        // ★ Random IV for each encryption ★
        byte[] iv = new byte[16];
        new SecureRandom().nextBytes(iv);
        // ... encrypt with random IV
    }
}`}
                  </div>
                </div>
              </div>
              <div className="border-t border-brand-border pt-3 mt-1 flex flex-col gap-1.5 text-xs text-brand-gray">
                <span className="font-bold text-brand-charcoal">Key Improvements:</span>
                <span className="flex items-center gap-1.5">✔ <strong className="text-brand-charcoal">No hardcoded key:</strong> Keys are generated per-device and stored hardware-backed.</span>
                <span className="flex items-center gap-1.5">✔ <strong className="text-brand-charcoal">Random IV:</strong> Each encryption operation uses a unique, cryptographically strong SecureRandom IV.</span>
                <span className="flex items-center gap-1.5">✔ <strong className="text-brand-charcoal">Enclave Protection:</strong> Keys never leave the secure hardware enclave.</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Audited Secure Outcome */}
      <div className="flex flex-col gap-4">
        <h4 className="font-sans text-sm font-bold text-brand-charcoal uppercase tracking-wider flex items-center gap-1.5 border-b border-brand-border pb-1">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          🔐 Audited Secure Outcome
        </h4>
        <div className="overflow-x-auto border border-brand-border">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="bg-brand-bg text-brand-charcoal border-b border-brand-border">
                <th className="p-2 font-bold">Test Scenario</th>
                <th className="p-2 font-bold">Result Payload</th>
                <th className="p-2 font-bold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border bg-brand-card">
              <tr>
                <td className="p-2 font-bold text-brand-charcoal">IDOR Attempt</td>
                <td className="p-2 text-brand-red">{'{"message":"Invalid transaction request","status":"failed"}'}</td>
                <td className="p-2 text-emerald-600 font-bold">✅ BLOCKED</td>
              </tr>
              <tr>
                <td className="p-2 font-bold text-brand-charcoal">Password Hijack</td>
                <td className="p-2 text-brand-red">{'{"message":"Incorrect current password","status":"failed"}'}</td>
                <td className="p-2 text-emerald-600 font-bold">✅ BLOCKED</td>
              </tr>
              <tr>
                <td className="p-2 font-bold text-brand-charcoal">Hardcoded Key check</td>
                <td className="p-2 text-brand-gray">strings app-debug.apk | grep "super secret" → no output</td>
                <td className="p-2 text-emerald-600 font-bold">✅ REMOVED</td>
              </tr>
              <tr>
                <td className="p-2 font-bold text-brand-charcoal">App Functionality</td>
                <td className="p-2 text-brand-gray">Login, Transfer, View Statement, Password resets</td>
                <td className="p-2 text-emerald-600 font-bold">✅ WORKING</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* SharedPreferences evidence */}
        <div className="border border-brand-border p-4 bg-brand-card">
          <span className="font-mono text-xs font-black text-brand-charcoal block mb-2">SHARED PREFERENCES XML EVIDENCE</span>
          <div className="bg-brand-charcoal text-zinc-300 p-3 font-mono text-[10px] overflow-x-auto whitespace-pre leading-relaxed mb-3">
{`<map>
    <string name="superSecurePassword">NZRGUJYLYGZ+bBWqElpGdQ==</string>
    <string name="EncryptedUsername">ZGluZXNo</string>
</map>`}
          </div>
          <div className="text-xs text-brand-gray flex flex-col gap-1">
            <p>• <strong className="text-brand-charcoal">EncryptedUsername:</strong> Base64 decodes simply to "dinesh" (not encrypted, only encoded).</p>
            <p>• <strong className="text-brand-charcoal">superSecurePassword:</strong> Encrypted successfully via Android Keystore system. The key remains secure within hardware and is completely decoupled from local application variables.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function PhishingKillChainWriteUp() {
  const [activePhase, setActivePhase] = useState<number>(1);

  return (
    <div className="flex flex-col gap-8 text-brand-charcoal">
      {/* Executive Summary */}
      <div className="border border-brand-border bg-brand-card p-5">
        <span className="font-mono text-[10px] text-brand-red font-bold uppercase tracking-wider block mb-1">
          // LAB EXECUTION SUMMARY
        </span>
        <h3 className="font-sans text-lg font-black text-brand-charcoal mb-2">
          End-to-End Phishing Kill Chain Simulation
        </h3>
        <p className="text-xs text-brand-gray leading-relaxed mb-4">
          This project simulates a complete Red Team operation in a controlled lab environment. This was not a theoretical exercise—we configured live servers, sent real emails, captured credentials, and leveraged them to gain direct SSH access to a mock internal system.
        </p>
        <div className="border-t border-brand-border pt-4">
          <span className="font-mono text-[10px] font-bold text-brand-charcoal uppercase block mb-2">
            🖥️ Lab Network Environment
          </span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-[11px] text-brand-gray">
            <div className="bg-brand-bg border border-brand-border p-2.5">
              <span className="font-bold text-brand-charcoal block mb-0.5">Attacker & Infrastructure</span>
              <p>Ubuntu 22.04 LTS</p>
              <p className="text-brand-red font-semibold">IP: 192.168.29.176</p>
            </div>
            <div className="bg-brand-bg border border-brand-border p-2.5">
              <span className="font-bold text-brand-charcoal block mb-0.5">Victim Simulation</span>
              <p>Windows 10 Enterprise</p>
              <p className="text-zinc-500">Same Local Subnet</p>
            </div>
            <div className="bg-brand-bg border border-brand-border p-2.5">
              <span className="font-bold text-brand-charcoal block mb-0.5">Optional Recon Testing</span>
              <p>Kali Linux 2024.1</p>
              <p className="text-zinc-500">Same Local Subnet</p>
            </div>
          </div>
        </div>
      </div>

      {/* Phase Selection Tabs */}
      <div className="flex flex-col gap-3">
        <h4 className="font-sans text-sm font-bold text-brand-charcoal uppercase tracking-wider flex items-center gap-1.5 border-b border-brand-border pb-1">
          <Terminal className="w-4 h-4 text-brand-red" />
          🎣 Interactive Attack Lifecycle (7 Phases)
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2">
          {[
            { id: 1, label: "Phase 1", title: "OSINT Recon" },
            { id: 2, label: "Phase 2", title: "Infra Setup" },
            { id: 3, label: "Phase 3", title: "Campaign" },
            { id: 4, label: "Phase 4", title: "Harvesting" },
            { id: 5, label: "Phase 5", title: "Pivot SSH" },
            { id: 6, label: "Phase 6", title: "Evasion" },
            { id: 7, label: "Phase 7", title: "Reporting" }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePhase(item.id)}
              className={`border p-2 flex flex-col items-center justify-center text-center transition-all cursor-pointer ${
                activePhase === item.id
                  ? "border-brand-charcoal bg-brand-charcoal text-white"
                  : "border-brand-border bg-brand-bg text-brand-charcoal hover:bg-brand-card"
              }`}
            >
              <span className="font-mono text-[9px] uppercase font-bold block">{item.label}</span>
              <span className="font-sans text-[11px] font-semibold leading-tight block">{item.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Phase Detailed Panels */}
      <div className="border border-brand-border p-5 bg-brand-card flex flex-col gap-4">
        {activePhase === 1 && (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between border-b border-brand-border pb-2">
              <span className="font-sans text-xs font-bold text-brand-charcoal uppercase tracking-wider">
                Phase 1: Reconnaissance (OSINT Simulation)
              </span>
              <span className="text-[10px] font-mono text-zinc-500">// TASK OVERVIEW</span>
            </div>
            <p className="text-xs text-brand-gray leading-relaxed">
              We simulated an attacker harvesting public-facing identities via OSINT pipelines (e.g. LinkedIn, corporate directories). A dummy lists of target employees was compiled to run the spear-phishing test.
            </p>
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[10px] text-zinc-600 bg-zinc-50 border border-zinc-100 px-2 py-0.5 inline-block w-fit uppercase font-bold">
                File Created: scripts/employees.csv
              </span>
              <div className="bg-brand-charcoal text-zinc-300 p-3.5 font-mono text-xs overflow-x-auto whitespace-pre leading-relaxed">
{`John Doe,john.doe+test1@gmail.com
Jane Smith,jane.smith+test2@gmail.com
Bob Johnson,bob.johnson+test3@gmail.com
Alice Brown,alice.brown+test4@gmail.com`}
              </div>
              <p className="text-[11px] text-zinc-500 italic mt-1">
                📌 Why: In a real-world engagement, this index would be built programmatically using automated OSINT harvesters like theHarvester or Hunter.io. Here, we safely mapped them to localized test aliases.
              </p>
            </div>
          </div>
        )}

        {activePhase === 2 && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-brand-border pb-2">
              <span className="font-sans text-xs font-bold text-brand-charcoal uppercase tracking-wider">
                Phase 2: Infrastructure Configuration & DNS Setup
              </span>
              <span className="text-[10px] font-mono text-zinc-500">// SERVER PIPELINE</span>
            </div>
            <p className="text-xs text-brand-gray leading-relaxed">
              Establishing resilient infrastructure is critical for bypass stability. We configured local name mapping, deployed the central dispatch panel, and calibrated direct SMTP pathways.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <span className="font-sans text-xs font-bold text-brand-charcoal">2.1 Local Name Configuration</span>
                <p className="text-[11px] text-brand-gray leading-relaxed">
                  Modified hosts files across Ubuntu, Kali, and Windows to spoof authoritative records locally.
                </p>
                <div className="bg-brand-charcoal text-zinc-300 p-3 font-mono text-[10px] overflow-x-auto whitespace-pre leading-relaxed">
{`# Edited C:\\Windows\\System32\\drivers\\etc\\hosts
192.168.29.176 mysecurelab.com login.mysecurelab.com

# Verification Check:
$ ping mysecurelab.com
PING mysecurelab.com (192.168.29.176) 56(84) bytes of data.`}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-sans text-xs font-bold text-brand-charcoal">2.2 Gophish Installation & Binding</span>
                <p className="text-[11px] text-brand-gray leading-relaxed">
                  Downloaded Gophish v0.12.1 and exposed the admin dashboard across the test network.
                </p>
                <div className="bg-brand-charcoal text-zinc-300 p-3 font-mono text-[10px] overflow-x-auto whitespace-pre leading-relaxed">
{`// config.json change to bind on all interfaces
"admin_server": {
  "listen_url": "0.0.0.0:3333",
  "use_tls": false
}`}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-brand-border pt-4">
              <div className="flex flex-col gap-2">
                <span className="font-sans text-xs font-bold text-brand-charcoal">2.3 Gmail SMTP Routing</span>
                <p className="text-[11px] text-brand-gray leading-relaxed">
                  Generated a 16-character Gmail App Password to route simulated alerts securely over port 587.
                </p>
                <div className="bg-brand-charcoal text-zinc-300 p-3 font-mono text-[10px] overflow-x-auto whitespace-pre leading-relaxed">
{`Host: smtp.gmail.com:587
Username: daitama830@gmail.com
Password: App Password (github_pat_11AYJSH...)

# SMTP Verification Output:
From: daitama830@gmail.com
Subject: It works!
This is an email letting you know that your gophish configuration was successful.`}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-sans text-xs font-bold text-brand-charcoal">2.4 Email Authentication Records</span>
                <p className="text-[11px] text-brand-gray leading-relaxed">
                  Created sample DNS directives to prevent spam triggers and maintain high reputation scores.
                </p>
                <div className="bg-brand-charcoal text-zinc-300 p-3 font-mono text-[10px] overflow-x-auto whitespace-pre leading-relaxed">
{`# Created configs/spf_dkim_dmarc.txt
SPF:   v=spf1 ip4:192.168.29.176 include:_spf.google.com ~all
DKIM:  v=DKIM1; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAA...
DMARC: v=DMARC1; p=reject; pct=100; rua=mailto:dmarc-reports@mysecurelab.com`}
                </div>
              </div>
            </div>
          </div>
        )}

        {activePhase === 3 && (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between border-b border-brand-border pb-2">
              <span className="font-sans text-xs font-bold text-brand-charcoal uppercase tracking-wider">
                Phase 3: Campaign Execution & Template Engineering
              </span>
              <span className="text-[10px] font-mono text-zinc-500">// EXECUTION</span>
            </div>
            <p className="text-xs text-brand-gray leading-relaxed">
              We generated a high-urgency, personalized password expiration advisory template utilizing customized parameter injections mapped dynamically by Gophish.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <span className="font-sans text-xs font-bold text-brand-charcoal">3.1 Email Template Composition (HTML)</span>
                <div className="bg-brand-charcoal text-zinc-300 p-3.5 font-mono text-[11px] overflow-x-auto whitespace-pre leading-relaxed">
{`<!-- Email subject: ⚠️ Action Required: Your password expires in 24 hours -->
<p>Dear {{.FirstName}},</p>
<p>Your enterprise active directory password expires in 24 hours.</p>
<p>Please click below to retain your current credentials:</p>
<br/>
<a href="{{.URL}}" style="background:#0078d4;color:#fff;padding:8px 16px;">
  ✅ Keep My Password
</a>`}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-sans text-xs font-bold text-brand-charcoal">3.2 Sending Campaign & Target Delivery</span>
                <p className="text-[11px] text-brand-gray leading-relaxed">
                  Linked the customized template with our cloned Microsoft login proxy, targeted our "Lab Targets" group of 4 alias recipients, and deployed the campaign.
                </p>
                <div className="bg-brand-bg border border-brand-border p-3 flex flex-col gap-1.5 font-sans">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-brand-charcoal">GoPhish Campaign Status:</span>
                    <span className="text-emerald-600 font-mono font-bold">DEPLOYED</span>
                  </div>
                  <div className="text-[11px] text-brand-gray flex flex-col gap-1">
                    <p>• Targets Registered: 4 Gmail Aliases</p>
                    <p>• Delivery Rate: 100% (4 / 4 messages routed successfully)</p>
                    <p>• Mailbox Status: Received directly in the inbox/spam of test users</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activePhase === 4 && (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between border-b border-brand-border pb-2">
              <span className="font-sans text-xs font-bold text-brand-charcoal uppercase tracking-wider">
                Phase 4: Office 365 Cloning & Plaintext Harvesting
              </span>
              <span className="text-[10px] font-mono text-zinc-500">// ATTACKER EXPLOITATION</span>
            </div>
            <p className="text-xs text-brand-gray leading-relaxed">
              We cloned a realistic Microsoft Office 365 web portal in GoPhish, instructing it to intercept form inputs before transparently redirecting the user back to the legitimate portal to maintain stealth.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <span className="font-sans text-xs font-bold text-brand-charcoal">4.1 Form Parameters Capture Configuration</span>
                <div className="bg-brand-charcoal text-zinc-300 p-3.5 font-mono text-[10px] overflow-x-auto whitespace-pre leading-relaxed">
{`<!-- Office 365 Web Form Action -->
<form method="POST">
  <input type="email" name="username" placeholder="you@company.com">
  <input type="password" name="password" placeholder="••••••••">
  <button type="submit">Sign in</button>
</form>

<!-- Captured settings inside Gophish UI -->
Redirect URL: https://www.google.com
Capture Submitted Data: Enabled
Capture Passwords: Enabled`}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-sans text-xs font-bold text-brand-charcoal">4.2 Live Captured Logs Output</span>
                <p className="text-[11px] text-brand-gray leading-relaxed">
                  Upon clicking the link and entering credentials, the simulated victim was redirected to Google. The plain-text values were successfully logged.
                </p>
                <div className="bg-brand-charcoal text-red-400 p-3.5 font-mono text-[10px] border border-red-950 overflow-x-auto whitespace-pre leading-relaxed">
{`[2026-06-19 21:46:52] gophish-server: [CAPTURED_DATA]
  -> source_ip: 192.168.29.112
  -> username: testuser@acmecorp.com
  -> password: P@ssw0rd123
  -> agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) ...
[2026-06-19 21:46:53] gophish-server: [REDIRECT] Redirecting victim to google.com`}
                </div>
              </div>
            </div>
          </div>
        )}

        {activePhase === 5 && (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between border-b border-brand-border pb-2">
              <span className="font-sans text-xs font-bold text-brand-charcoal uppercase tracking-wider">
                Phase 5: Post-Exploitation & SSH Lateral Movement
              </span>
              <span className="text-[10px] font-mono text-zinc-500">// LATERAL PIVOT</span>
            </div>
            <p className="text-xs text-brand-gray leading-relaxed">
              We demonstrated the catastrophic lateral impact of single-credential disclosure. We set up an active Ubuntu SSH terminal server, created a matching local victim profile, and executed a Python script to automate terminal access.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <span className="font-sans text-xs font-bold text-brand-charcoal">5.1 Mock Victim Server Setup</span>
                <div className="bg-brand-charcoal text-zinc-300 p-3 font-mono text-[11px] overflow-x-auto whitespace-pre leading-relaxed">
{`# Installed OpenSSH server on mock target (Ubuntu)
$ sudo apt install openssh-server -y

# Created target victim user configuration
$ sudo useradd -m -s /bin/bash victim_user
$ echo "victim_user:P@ssw0rd123" | sudo chpasswd`}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-sans text-xs font-bold text-brand-charcoal">5.2 Python Paramiko Automation Execution</span>
                <div className="bg-brand-charcoal text-emerald-400 p-3 font-mono text-[10px] border border-emerald-950 overflow-x-auto whitespace-pre leading-relaxed max-h-[220px]">
{`=====================================
POST-EXPLOITATION KILL CHAIN PHASE
=====================================

[*] Attempting lateral movement to 127.0.0.1:22 with victim_user...
[+] SUCCESS! Logged in as victim_user on 127.0.0.1

[*] Executing reconnaissance commands...
[+] Current User: victim_user
[+] Hostname: subin-virtual-machine

[+] Directory listing of /home/victim_user/:
total 32
drwxr-x--- 5 victim_user victim_user 4096 Jun 19 23:25 .
drwxr-xr-x 7 root        root        4096 Jun 19 23:09 ..
-rw-r--r-- 1 victim_user victim_user  220 Jan  6  2022 .bash_logout
-rw-r--r-- 1 victim_user victim_user 3771 Jan  6  2022 .bashrc
drwx------ 2 victim_user victim_user 4096 Jun 19 23:25 .cache
-rw-r--r-- 1 victim_user victim_user  807 Jan  6  2022 .profile

[+] Created a mock exfiltrated file: /home/victim_user/stolen_data.txt

[!] Lateral movement simulation complete. Attacker has compromised this server.
[*] Connection closed.`}
                </div>
              </div>
            </div>
          </div>
        )}

        {activePhase === 6 && (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between border-b border-brand-border pb-2">
              <span className="font-sans text-xs font-bold text-brand-charcoal uppercase tracking-wider">
                Phase 6: Advanced Evasion & Concealment Tactics
              </span>
              <span className="text-[10px] font-mono text-zinc-500">// STEALTH & REDIRECTS</span>
            </div>
            <p className="text-xs text-brand-gray leading-relaxed">
              We implemented standard red-team masking techniques, serving the capture forms on secure, reputable structures and setting up trusted local reverse proxies.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="border border-brand-border p-3.5 bg-brand-bg">
                <span className="font-sans text-xs font-bold text-brand-charcoal block mb-1">6.1 HTTPS Nginx Routing</span>
                <p className="text-[11px] text-brand-gray leading-relaxed mb-2">
                  Deployed local self-signed SSL certificates over Nginx reverse proxies to remove standard unencrypted browser warning tags.
                </p>
                <div className="bg-brand-charcoal text-zinc-300 p-2 font-mono text-[9px] overflow-x-auto whitespace-pre">
{`# nginx configs/ssl_nginx.conf
listen 443 ssl;
ssl_certificate /etc/ssl/cert.pem;`}
                </div>
              </div>

              <div className="border border-brand-border p-3.5 bg-brand-bg">
                <span className="font-sans text-xs font-bold text-brand-charcoal block mb-1">6.2 Victim Hand-Off Chain</span>
                <p className="text-[11px] text-brand-gray leading-relaxed">
                  Configured post-submission actions to redirect to the authoritative corporate office portal (https://www.google.com). The target assumes a standard login timeout occurred.
                </p>
              </div>

              <div className="border border-brand-border p-3.5 bg-brand-bg">
                <span className="font-sans text-xs font-bold text-brand-charcoal block mb-1">6.3 Domain Homoglyphs</span>
                <p className="text-[11px] text-brand-gray leading-relaxed">
                  Simulated lookalike domain tricks (e.g. typosquatting and replacement of characters like micros0ft.com) using GoPhish's URL trackers.
                </p>
              </div>
            </div>
          </div>
        )}

        {activePhase === 7 && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-brand-border pb-2">
              <span className="font-sans text-xs font-bold text-brand-charcoal uppercase tracking-wider">
                Phase 7: Reporting, Metrics & Defensive Remediations
              </span>
              <span className="text-[10px] font-mono text-zinc-500">// ANALYSIS</span>
            </div>
            <p className="text-xs text-brand-gray leading-relaxed">
              The project concluded with the creation of an extensive Red Team report detailing precise findings, impact graphs, and defense implementations.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <span className="font-sans text-xs font-bold text-brand-charcoal">7.1 Simulated Statistics Audit</span>
                <div className="overflow-x-auto border border-brand-border">
                  <table className="w-full text-left text-xs font-mono">
                    <thead className="bg-brand-charcoal text-white">
                      <tr>
                        <th className="p-2 font-bold">Metric Item</th>
                        <th className="p-2 font-bold text-right">Count / Rate</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-border bg-brand-bg text-brand-gray">
                      <tr>
                        <td className="p-2 font-semibold">Emails Successfully Routed</td>
                        <td className="p-2 text-right">4 (100%)</td>
                      </tr>
                      <tr>
                        <td className="p-2 font-semibold">Victim Opens Captured</td>
                        <td className="p-2 text-right">4 (100% - manual)</td>
                      </tr>
                      <tr>
                        <td className="p-2 font-semibold">Cloned Link Clicks Logged</td>
                        <td className="p-2 text-right">4 (100% - manual)</td>
                      </tr>
                      <tr>
                        <td className="p-2 font-semibold">Plaintext Credentials Captured</td>
                        <td className="p-2 text-right text-brand-red font-bold">1 Valid Account</td>
                      </tr>
                      <tr>
                        <td className="p-2 font-semibold">Lateral SSH compromise verified</td>
                        <td className="p-2 text-right text-emerald-600 font-bold">✅ Yes (Paramiko)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="flex flex-col gap-2 bg-brand-bg border border-brand-border p-3">
                <span className="font-sans text-xs font-bold text-brand-charcoal">7.2 Core Defensive Recommendations</span>
                <div className="text-[11px] text-brand-gray flex flex-col gap-2">
                  <p>
                    <strong className="text-brand-charcoal">1. MFA Security (FIDO2 Keys):</strong> Restricting access strictly to hardware security tokens (e.g. Yubikeys) blocks reverse-proxy credential capturing natively.
                  </p>
                  <p>
                    <strong className="text-brand-charcoal">2. Email Authentication (SPF/DKIM/DMARC):</strong> Restrict domains to fully enforce strict DMARC header validation to reject spoofed campaigns automatically.
                  </p>
                  <p>
                    <strong className="text-brand-charcoal">3. Network Segmentation & Threat Logs:</strong> Monitor active SSH server queries to intercept lateral pivot attempts instantly.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Campaign Outcomes Statistics Visual Panel */}
      <div className="flex flex-col gap-4">
        <h4 className="font-sans text-sm font-bold text-brand-charcoal uppercase tracking-wider flex items-center gap-1.5 border-b border-brand-border pb-1">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          📊 Lab Simulation Engagement Metric Results
        </h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "Emails Sent", val: "4", detail: "100% Delivery Success" },
            { label: "Link Click Rate", val: "100%", detail: "All Targets Engaged" },
            { label: "Harvest Success", val: "1", detail: "Plaintext Creds Secured" },
            { label: "Lateral Movement", val: "COMPLETED", detail: "Active SSH Server Pivot" }
          ].map((stat, i) => (
            <div key={i} className="border border-brand-border bg-brand-card p-3 text-center">
              <span className="font-sans text-[10px] text-brand-gray uppercase tracking-wider block">{stat.label}</span>
              <span className="font-sans text-2xl font-black text-brand-red block my-1">{stat.val}</span>
              <span className="font-mono text-[9px] text-brand-gray leading-tight block">{stat.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CybersecFrameworkWriteUp() {
  const [activeTab, setActiveTab] = useState<"protection" | "endpoint" | "risk">("protection");
  const [selectedUser, setSelectedUser] = useState<"manager" | "hr" | "developer">("developer");
  const [selectedAsset, setSelectedAsset] = useState<"salaries" | "clients">("salaries");
  const [accessResult, setAccessResult] = useState<{ status: "GRANTED" | "DENIED" | null; msg: string }>({ status: null, msg: "" });
  const [clamScanRunning, setClamScanRunning] = useState(false);
  const [clamScanLines, setClamScanLines] = useState<string[]>([]);
  const [clamScanDone, setClamScanDone] = useState(false);
  const [activeIncidentStep, setActiveIncidentStep] = useState<number>(1);

  const testAccessControl = () => {
    setAccessResult({ status: null, msg: "Connecting to server..." });
    setTimeout(() => {
      if (selectedUser === "developer") {
        setAccessResult({
          status: "DENIED",
          msg: `[-] ACCESS DENIED: User 'developer' does not belong to authorized departments (Management / HR).\n[security_policy] Enforcing Principle of Least Privilege (PoLP).\n[audit_log] Unauthorized access attempt logged for IP 192.168.31.138.`
        });
      } else {
        const readableUser = selectedUser === "manager" ? "Manager" : "HR Specialist";
        const readableAsset = selectedAsset === "salaries" ? "salaries.txt" : "clients.txt";
        setAccessResult({
          status: "GRANTED",
          msg: `[+] ACCESS GRANTED: User '${selectedUser}' (${readableUser}) authenticated successfully.\n[info] Reading '/company-data/${readableAsset}'...\n[data] Decrypting on-the-fly and loading corporate file parameters.\n[audit_log] File read completed for user '${selectedUser}'.`
        });
      }
    }, 600);
  };

  const startClamScan = () => {
    setClamScanRunning(true);
    setClamScanDone(false);
    setClamScanLines(["$ clamscan -r /company-data --bell"]);
    
    const lines = [
      "----------- SCAN SUMMARY -----------",
      "Known viruses: 3684122",
      "Engine version: 0.103.11",
      "Scanned directories: 1",
      "Scanning /company-data/salaries.txt ... OK",
      "Scanning /company-data/clients.txt ... OK",
      "Scanning /company-data/eicar.com.txt ... FOUND",
      "--> /company-data/eicar.com.txt: Win.Test.EICAR_HSTR-21 FOUND",
      "----------- DETECTED THREATS -----------",
      "[!] WARNING: Malware signature matched!",
      "Data quarantine action triggered successfully.",
      "Infected files: 1",
      "Total files scanned: 3",
      "Time: 0.421 sec (0 m 0 s)",
      "[+] ClamAV threat containment complete. Business assets safe."
    ];

    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < lines.length) {
        setClamScanLines(prev => [...prev, lines[currentLine]]);
        currentLine++;
      } else {
        clearInterval(interval);
        setClamScanRunning(false);
        setClamScanDone(true);
      }
    }, 250);
  };

  const incidentSteps = [
    {
      step: 1,
      title: "Detection",
      desc: "Identify security anomalies or alerts. fail2ban logs automatically detect recursive authentication failures on port 22/tcp; ClamAV signature matches flag potential EICAR/malware payloads on filesystem uploads."
    },
    {
      step: 2,
      title: "Containment",
      desc: "Contain threat spread. Fail2Ban issues local iptables block on attacker host IP. UFW drops unauthorized connections. Company-data directory access is restricted strictly to authorized Manager/HR department IDs."
    },
    {
      step: 3,
      title: "Eradication",
      desc: "Remove threat actors/malware. ClamAV deletes the infected EICAR test file. SSH weak MAC encryption algorithms are disabled via sshd_config and services are restarted."
    },
    {
      step: 4,
      title: "Recovery",
      desc: "Restore standard server operations safely. Re-import company-data files from secure sandboxed '/backup' repositories. Validate firewall settings and verify user permissions are fully compliant."
    },
    {
      step: 5,
      title: "Post-Incident Review",
      desc: "Conduct comprehensive review of incident root-cause. Push update-feeds to GVM/OpenVAS scanners, analyze network logs, and schedule mandatory security awareness sessions for the business employees."
    }
  ];

  return (
    <div className="flex flex-col gap-8 text-brand-charcoal">
      {/* Executive Overview Panel */}
      <div className="border border-brand-border bg-brand-card p-5">
        <span className="font-mono text-[10px] text-brand-red font-bold uppercase tracking-wider block mb-1">
          // DEFENSIVE SECURITY FRAMEWORK
        </span>
        <h3 className="font-sans text-lg font-black text-brand-charcoal mb-2">
          Open-Source Cybersecurity Implementation
        </h3>
        <p className="text-xs text-brand-gray leading-relaxed mb-4">
          Designed and implemented a cost-effective, multi-layered security framework for a small IT services company in a virtualized lab environment (Ubuntu Server & Kali Linux). The focus is to proactively defend against ransomware, brute-force, insider threats, data breaches, and DoS attacks.
        </p>
        <div className="border-t border-brand-border pt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="font-mono text-[11px] text-brand-gray">
            <span className="font-bold text-brand-charcoal block mb-1">🔧 Lab Infrastructure Specs</span>
            <p>• Ubuntu Server 22.04.5 (Target Server) — IP: 192.168.31.138</p>
            <p>• Kali Linux (Attacker Simulation) — Same Local Segment</p>
          </div>
          <div className="font-mono text-[11px] text-brand-gray">
            <span className="font-bold text-brand-charcoal block mb-1">📂 Disaster Recovery Safeguards</span>
            <p>• Automated folder redundancy setup: <code className="bg-brand-bg px-1 py-0.5 text-brand-red border border-brand-border text-[10px]">sudo cp -r /company-data /backup</code></p>
            <p>• Department assets segmented securely using POSIX permissions.</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-brand-border">
        {[
          { id: "protection", label: "Access & Network Hardening" },
          { id: "endpoint", label: "Endpoint & Scan Diagnostics" },
          { id: "risk", label: "Risk & Incident Response" }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 py-3 px-4 text-xs font-bold uppercase tracking-wider text-center border-t border-l border-r -mb-[1px] transition-all cursor-pointer ${
              activeTab === tab.id
                ? "bg-brand-card text-brand-red border-brand-border border-b-brand-card font-black"
                : "bg-brand-bg text-brand-gray border-transparent hover:text-brand-charcoal"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content Panels */}
      <div className="border border-brand-border bg-brand-card p-5">
        {activeTab === "protection" && (
          <div className="flex flex-col gap-6">
            <div>
              <h4 className="font-sans text-xs font-black text-brand-charcoal uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Users className="w-4 h-4 text-brand-red" />
                1. Principle of Least Privilege (PoLP) Interactive Tester
              </h4>
              <p className="text-xs text-brand-gray leading-relaxed mb-4">
                To prevent insider threats and unauthorized access, user permissions are strictly department-based. Select an active profile and an enterprise database file asset to test permission authorization levels.
              </p>
              
              {/* Interactive Tester Box */}
              <div className="border border-brand-border bg-brand-bg p-4 flex flex-col md:flex-row gap-4 justify-between items-stretch">
                <div className="flex flex-col gap-3 justify-center md:w-2/5">
                  <div>
                    <label className="font-mono text-[10px] text-brand-gray uppercase font-bold block mb-1">Select User Profile</label>
                    <select
                      value={selectedUser}
                      onChange={(e) => setSelectedUser(e.target.value as any)}
                      className="w-full bg-brand-card border border-brand-border text-xs p-2 font-mono"
                    >
                      <option value="manager">Manager (Management Dept.)</option>
                      <option value="hr">HR Specialist (Human Resources)</option>
                      <option value="developer">Developer (Development Team)</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-mono text-[10px] text-brand-gray uppercase font-bold block mb-1">Select Protected Asset</label>
                    <select
                      value={selectedAsset}
                      onChange={(e) => setSelectedAsset(e.target.value as any)}
                      className="w-full bg-brand-card border border-brand-border text-xs p-2 font-mono"
                    >
                      <option value="salaries">/company-data/salaries.txt</option>
                      <option value="clients">/company-data/clients.txt</option>
                    </select>
                  </div>
                  <button
                    onClick={testAccessControl}
                    className="bg-brand-charcoal hover:bg-brand-red text-white font-sans text-xs font-bold py-2.5 px-4 uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Test Access Control
                  </button>
                </div>

                <div className="flex flex-col gap-1.5 md:w-3/5 bg-brand-charcoal p-3.5 font-mono text-[11px] h-[130px] overflow-y-auto border border-zinc-950 text-emerald-400">
                  <span className="text-[9px] text-zinc-500">// SIMULATED PERMISSION MONITOR</span>
                  {accessResult.status === null && !accessResult.msg ? (
                    <span className="text-zinc-400">Configure parameters on the left and click "Test Access Control" to audit policy constraints.</span>
                  ) : accessResult.status === "DENIED" ? (
                    <div className="flex flex-col gap-1 text-red-400 font-bold whitespace-pre-wrap">
                      {accessResult.msg}
                    </div>
                  ) : (
                    <div className="flex flex-col gap-1 text-emerald-400 whitespace-pre-wrap">
                      {accessResult.msg}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="border-t border-brand-border pt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-sans text-xs font-black text-brand-charcoal uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-brand-red" />
                  2. Fail2Ban Brute-Force Shield
                </h4>
                <p className="text-xs text-brand-gray leading-relaxed mb-3">
                  Configured Fail2Ban jail templates to actively monitor authentication attempts, automatically banning persistent dictionary attackers on the network.
                </p>
                <div className="bg-brand-bg border border-brand-border p-3 font-mono text-[11px] text-brand-gray flex flex-col gap-1">
                  <div className="flex justify-between border-b border-brand-border pb-1 font-bold text-brand-charcoal">
                    <span>Config Parameter</span>
                    <span>Assigned Value</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Max Auth Retries</span>
                    <span className="text-brand-red font-bold">5 failures</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Scan Window (Find Time)</span>
                    <span>600 seconds</span>
                  </div>
                  <div className="flex justify-between">
                    <span>IP Ban Duration (Ban Time)</span>
                    <span className="text-brand-charcoal font-bold">600 seconds</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-sans text-xs font-black text-brand-charcoal uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-brand-red" />
                  3. UFW Firewall & DoS Mitigator
                </h4>
                <p className="text-xs text-brand-gray leading-relaxed mb-3">
                  Closed all unused sockets to reduce exposure and locked down the server's SSH gateway utilizing connection rate limits.
                </p>
                <div className="bg-brand-bg border border-brand-border p-3 font-mono text-[11px] text-brand-gray flex flex-col gap-1">
                  <p className="text-xs font-black text-brand-charcoal uppercase tracking-wider border-b border-brand-border pb-0.5">// DEFAULT RULES</p>
                  <p>• Incoming: <span className="text-red-600 font-bold">DENY</span> | Outgoing: <span className="text-emerald-600 font-bold">ALLOW</span></p>
                  <p className="text-xs font-black text-brand-charcoal uppercase tracking-wider border-b border-brand-border pb-0.5 mt-1">// PORT RULES</p>
                  <p>• SSH Gateway: <code className="bg-brand-card px-1 py-0.5 border text-brand-charcoal">22/TCP - ALLOWED</code></p>
                  <p>• Rate Limit Policy: <code className="bg-brand-card px-1 py-0.5 border text-brand-red font-bold">sudo ufw limit ssh</code></p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "endpoint" && (
          <div className="flex flex-col gap-6">
            <div>
              <h4 className="font-sans text-xs font-black text-brand-charcoal uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Terminal className="w-4 h-4 text-brand-red" />
                1. ClamAV Antivirus Active Scanner (EICAR Malware Validation)
              </h4>
              <p className="text-xs text-brand-gray leading-relaxed mb-4">
                Anti-malware detection is fully validated on the Ubuntu Server utilizing the standardized EICAR malware test string. Click the scanner toggle below to run a real-time command line scan audit on corporate folders.
              </p>

              {/* ClamAV Scanner Console */}
              <div className="border border-brand-border bg-brand-bg p-4 flex flex-col gap-4">
                <div className="flex justify-between items-center flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="font-mono text-xs text-brand-charcoal font-bold">ClamAV Daemon V0.103.11</span>
                  </div>
                  <button
                    disabled={clamScanRunning}
                    onClick={startClamScan}
                    className="bg-brand-charcoal hover:bg-brand-red text-white disabled:bg-zinc-300 font-sans text-xs font-bold py-1.5 px-4 uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    {clamScanRunning ? "Scanning..." : "Execute Scan Check"}
                  </button>
                </div>

                <div className="bg-brand-charcoal text-zinc-300 p-3.5 font-mono text-[10px] min-h-[140px] border border-zinc-950 overflow-x-auto whitespace-pre leading-relaxed">
                  {clamScanLines.map((line, i) => (
                    <p
                      key={i}
                      className={
                        line.includes("FOUND") || line.includes("WARNING")
                          ? "text-red-400 font-bold"
                          : line.includes("complete") || line.includes("OK")
                          ? "text-emerald-400"
                          : "text-zinc-300"
                      }
                    >
                      {line}
                    </p>
                  ))}
                  {!clamScanRunning && !clamScanDone && (
                    <span className="text-zinc-500">// Terminal idle. Click 'Execute Scan Check' to run the verification payload...</span>
                  )}
                </div>
              </div>
            </div>

            <div className="border-t border-brand-border pt-6">
              <h4 className="font-sans text-xs font-black text-brand-charcoal uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-brand-red" />
                2. Greenbone Vulnerability Management (OpenVAS Scan Findings)
              </h4>
              <p className="text-xs text-brand-gray leading-relaxed mb-4">
                Successfully configured GVM/OpenVAS feeds on the server and executed a strict scan to identify outstanding technical debts. The diagnostic run revealed two active issues:
              </p>

              <div className="overflow-x-auto border border-brand-border">
                <table className="w-full text-left text-xs font-mono">
                  <thead>
                    <tr className="bg-brand-charcoal text-white border-b border-brand-border">
                      <th className="p-2.5 font-bold">Identified Vulnerability</th>
                      <th className="p-2.5 font-bold">Severity</th>
                      <th className="p-2.5 font-bold">Remediation Action Required</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-border bg-brand-bg text-brand-gray">
                    <tr>
                      <td className="p-2.5 font-bold text-brand-charcoal">Report Outdated / EOL Scan Engine</td>
                      <td className="p-2.5 text-red-600 font-bold bg-red-50/50">HIGH (9.0)</td>
                      <td className="p-2.5">Synchronize and update active Greenbone vulnerability assessment feeds.</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-bold text-brand-charcoal">Weak MAC Algorithms Supported (SSH)</td>
                      <td className="p-2.5 text-amber-600 font-bold bg-amber-50/50">LOW (2.6)</td>
                      <td className="p-2.5">Edit <code className="bg-brand-card border px-1">/etc/ssh/sshd_config</code> to deactivate weak SHA1 and MD5-based message authentication codes.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === "risk" && (
          <div className="flex flex-col gap-6">
            <div>
              <h4 className="font-sans text-xs font-black text-brand-charcoal uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-brand-red" />
                1. Small Business Risk Assessment Matrix
              </h4>
              <p className="text-xs text-brand-gray leading-relaxed mb-3">
                Risk matrices govern structural priority allocations. High threat likelihood and operational impacts require immediate, layered compensating controls:
              </p>

              <div className="overflow-x-auto border border-brand-border">
                <table className="w-full text-left text-xs font-mono">
                  <thead>
                    <tr className="bg-brand-charcoal text-white border-b border-brand-border">
                      <th className="p-2.5 font-bold">Corporate Threat Scenario</th>
                      <th className="p-2.5 font-bold">Likelihood</th>
                      <th className="p-2.5 font-bold">Impact</th>
                      <th className="p-2.5 font-bold">Assigned Risk Level</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-border bg-brand-bg text-brand-gray">
                    {[
                      { threat: "Email Phishing Attempts", like: "High", imp: "High", risk: "CRITICAL", color: "text-red-600 bg-red-100 font-black border-red-200" },
                      { threat: "Ransomware Infections", like: "High", imp: "High", risk: "CRITICAL", color: "text-red-600 bg-red-100 font-black border-red-200" },
                      { threat: "Insider Unauthorized Access", like: "Medium", imp: "High", risk: "HIGH", color: "text-amber-600 bg-amber-100 font-bold border-amber-200" },
                      { threat: "SSH Port Brute Force Attack", like: "High", imp: "Medium", risk: "HIGH", color: "text-amber-600 bg-amber-100 font-bold border-amber-200" },
                      { threat: "Confidential Data Breach", like: "Medium", imp: "High", risk: "HIGH", color: "text-amber-600 bg-amber-100 font-bold border-amber-200" },
                      { threat: "Denial of Service (DoS)", like: "Medium", imp: "Medium", risk: "MEDIUM", color: "text-yellow-600 bg-yellow-100 border-yellow-200" }
                    ].map((row, idx) => (
                      <tr key={idx} className="hover:bg-brand-card transition-colors">
                        <td className="p-2.5 font-bold text-brand-charcoal">{row.threat}</td>
                        <td className="p-2.5">{row.like}</td>
                        <td className="p-2.5">{row.imp}</td>
                        <td className="p-2.5">
                          <span className={`px-2 py-0.5 border text-[10px] ${row.color}`}>
                            {row.risk}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="border-t border-brand-border pt-6">
              <h4 className="font-sans text-xs font-black text-brand-charcoal uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-brand-red" />
                2. Interactive Incident Response Playbook Step-by-Step
              </h4>
              <p className="text-xs text-brand-gray leading-relaxed mb-4">
                Established strict procedures to systematically identify, isolate, and recover from network intrusions. Click any phase below to trace the active playbook response flow.
              </p>

              {/* Incident Response Playbook Interactive Widget */}
              <div className="flex flex-col md:flex-row border border-brand-border bg-brand-bg">
                {/* Step Picker Left */}
                <div className="flex flex-row md:flex-col border-b md:border-b-0 md:border-r border-brand-border bg-brand-card divide-x md:divide-x-0 md:divide-y divide-brand-border md:w-1/3">
                  {incidentSteps.map(step => (
                    <button
                      key={step.step}
                      onClick={() => setActiveIncidentStep(step.step)}
                      className={`flex-1 p-3 text-left font-sans text-xs font-bold uppercase transition-all flex items-center gap-2 cursor-pointer ${
                        activeIncidentStep === step.step
                          ? "bg-brand-bg text-brand-red"
                          : "text-brand-gray hover:bg-brand-bg hover:text-brand-charcoal"
                      }`}
                    >
                      <span className={`w-5 h-5 flex items-center justify-center rounded-none font-mono text-[10px] border ${
                        activeIncidentStep === step.step
                          ? "border-brand-red bg-brand-red text-white"
                          : "border-brand-border bg-brand-card text-brand-gray"
                      }`}>
                        0{step.step}
                      </span>
                      <span className="hidden sm:inline">{step.title}</span>
                    </button>
                  ))}
                </div>

                {/* Step Detail Panel Right */}
                <div className="p-4 md:w-2/3 flex flex-col gap-2 min-h-[140px] justify-center bg-brand-bg">
                  {incidentSteps.map(step => {
                    if (step.step !== activeIncidentStep) return null;
                    return (
                      <div key={step.step} className="flex flex-col gap-1.5 animate-fadeIn">
                        <span className="font-mono text-[10px] text-brand-red font-bold uppercase tracking-wider">
                          // PLAYBOOK STAGE 0{step.step}: {step.title.toUpperCase()}
                        </span>
                        <h5 className="font-sans text-sm font-black text-brand-charcoal">
                          Active Remediation & Protocols
                        </h5>
                        <p className="text-xs text-brand-gray leading-relaxed font-sans">
                          {step.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Awareness note */}
              <div className="bg-brand-card border border-brand-border p-3.5 mt-4 text-[11px] text-brand-gray leading-relaxed">
                📢 <strong className="text-brand-charcoal">Monthly Security Awareness Training:</strong> Controls are only as strong as the human element. Enforced monthly interactive drills covering active phishing header identification, password hardening, safe browsing, and escalation procedures.
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Outcome Banner */}
      <div className="flex flex-col gap-4">
        <h4 className="font-sans text-sm font-bold text-brand-charcoal uppercase tracking-wider flex items-center gap-1.5 border-b border-brand-border pb-1">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          📊 Defensive Security Architecture Outcomes
        </h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "Vulnerability Scanning", val: "IMPLEMENTED", detail: "GVM/OpenVAS Audits" },
            { label: "IP Brute-Force Bans", val: "ACTIVE", detail: "Fail2Ban Protection" },
            { label: "ClamAV Antivirus Check", val: "SUCCESSFUL", detail: "EICAR Threat Detected" },
            { label: "Principle of Least Privilege", val: "POSIX SECURED", detail: "Manager/HR segmentation" }
          ].map((stat, i) => (
            <div key={i} className="border border-brand-border bg-brand-card p-3 text-center">
              <span className="font-sans text-[10px] text-brand-gray uppercase tracking-wider block">{stat.label}</span>
              <span className="font-sans text-lg font-black text-brand-red block my-1">{stat.val}</span>
              <span className="font-mono text-[9px] text-brand-gray leading-tight block">{stat.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section
      id="projects"
      className="relative py-24 px-6 md:px-12 bg-brand-bg border-b border-brand-border"
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-brand-border pb-6 gap-4">
          <div>
            <span className="font-mono text-xs text-brand-red font-bold uppercase tracking-widest">[ 04 / STUDY MODULE ]</span>
            <h2 className="font-sans text-4xl md:text-5xl font-black tracking-tighter text-brand-charcoal mt-1">
              Projects
            </h2>
          </div>
          <p className="font-mono text-xs text-brand-gray uppercase tracking-wider">
            Click case study to view details
          </p>
        </div>

        {/* 2-Column Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {projectsData.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="border border-brand-border bg-brand-card p-6 flex flex-col justify-between relative group rounded-none"
            >
              <div>
                {/* Visual Technical Mockup Display Screen */}
                <div className={`aspect-[16/10] bg-brand-charcoal overflow-hidden relative border border-brand-border mb-6 flex flex-col justify-between font-mono select-none ${(project.id === "insecurebank" || project.id === "phishing" || project.id === "cybersec-framework") ? "" : "p-4"}`}>
                  {project.id === "insecurebank" ? (
                    <img
                      src="https://i.ibb.co/v49VJjTc/bankv212-38-46-PM.png"
                      alt={project.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : project.id === "phishing" ? (
                    <img
                      src="https://i.ibb.co/3yxt8t6F/Untitled-design-2.png"
                      alt={project.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : project.id === "cybersec-framework" ? (
                    <img
                      src="https://i.ibb.co/zTymHmdd/Untitled-design-3.png"
                      alt={project.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <>
                      {/* Top Header of Console Mockup */}
                      <div className="flex justify-between items-center text-[10px] text-zinc-400 border-b border-zinc-800 pb-2">
                        <span className="flex items-center gap-1.5 uppercase font-bold text-brand-red">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-pulse" />
                          SYSTEM_STATUS: LIVE
                        </span>
                        <span>SEC_LAYER_V2</span>
                      </div>

                      {/* Central Simulated Interface */}
                      <div className="my-auto py-3 text-left">
                        {project.mockupType === "android" && (
                          <div className="flex flex-col gap-1.5 text-xs text-emerald-400">
                            <span className="text-[10px] text-zinc-500">// ANALYZING: Android InsecureBankv2</span>
                            <span className="flex gap-1 items-center font-bold text-red-500">
                              <ShieldAlert className="w-3.5 h-3.5" /> ROOT_DETECTION: BYPASS_SUCCESSFUL
                            </span>
                            <span className="text-zinc-400">Loading Hooking Engine... Frida injected successfully.</span>
                            <span className="text-brand-red">CRITICAL: SSL Pinning bypassed at [0x41AB9D]</span>
                            <span className="text-emerald-500">[OK] Injecting encryption layer CipherSuite v2...</span>
                          </div>
                        )}

                        {project.mockupType === "phishing" && (
                          <div className="flex flex-col gap-1 text-[11px] text-amber-400">
                            <span className="text-[9px] text-zinc-500">// SIMULATED RECONNAISSANCE</span>
                            <span className="text-zinc-400">$ target-intel --domain corporate.com</span>
                            <span className="text-emerald-400">Checking SPF... NONE | Checking DMARC... NOT ENFORCED</span>
                            <span className="text-zinc-400">Setting up Reverse Proxy server at: update-portal.com</span>
                            <span className="text-red-500 font-bold">WARNING: Session tokens harvested (2FA Bypass)</span>
                          </div>
                        )}

                        {project.mockupType === "cybersec" && (
                          <div className="flex flex-col gap-1 text-[11px] text-emerald-400 font-mono">
                            <span className="text-[9px] text-zinc-500">// AUDITING THREAT VECTOR ENVIRONMENT</span>
                            <span className="text-zinc-400">$ systemctl status fail2ban ufw clamav-daemon</span>
                            <span className="text-emerald-400 font-bold">● fail2ban.service - Fail2Ban Service (ACTIVE)</span>
                            <span className="text-emerald-400 font-bold">● ufw.service - Uncomplicated Firewall (ACTIVE)</span>
                            <span className="text-emerald-400 font-bold">● clamav-daemon.service - ClamAV (ACTIVE)</span>
                            <span className="text-amber-500 font-bold">[!] Fail2Ban: Banned IP 192.168.31.200 (SSH Abuse)</span>
                          </div>
                        )}

                        {project.mockupType === "flappy" && (
                          <div className="flex flex-col gap-1.5 text-xs text-blue-400 border border-zinc-800 p-2 bg-zinc-950/80">
                            <div className="flex justify-between text-[8px] text-zinc-500">
                              <span>BIRD_Y: 245.54</span>
                              <span>VELOCITY: -4.5</span>
                            </div>
                            <div className="flex justify-center items-center gap-1">
                              <div className="w-3 h-3 bg-brand-red rounded-full flex items-center justify-center text-[8px] text-white font-black animate-bounce">
                                B
                              </div>
                              <span className="text-[10px] text-zinc-300">== Pipes Recycled: [0x5f3759df]</span>
                            </div>
                            <div className="text-center text-[10px] text-emerald-400 font-bold mt-1">
                              SCORE STREAK: 124
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Bottom UI labels */}
                      <div className="flex justify-between items-center text-[8px] text-zinc-500 border-t border-zinc-800 pt-2 uppercase">
                        <span>GRID_LOC: [A23_B89]</span>
                        <span>&copy; Subin P</span>
                      </div>
                    </>
                  )}
                </div>

                {/* Typography metadata */}
                <div className="flex justify-between items-baseline mb-2">
                  <span className="font-mono text-xs text-brand-red font-bold uppercase tracking-wider">
                    {project.category}
                  </span>
                  <span className="font-mono text-[9px] text-brand-gray">
                    [ PROJECT 0{idx + 1} ]
                  </span>
                </div>

                <h3 className="font-sans text-xl md:text-2xl font-black text-brand-charcoal tracking-tight group-hover:text-brand-red transition-colors mb-3">
                  {project.title}
                </h3>

                <p className="text-sm text-brand-gray leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 text-[10px] font-mono text-brand-charcoal border border-brand-border bg-brand-bg uppercase"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Interaction Buttons */}
              <div className="flex gap-3 border-t border-brand-border pt-4 mt-auto">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="flex-1 py-2.5 px-4 bg-brand-charcoal text-brand-bg hover:bg-brand-red hover:text-white transition-all text-xs font-semibold tracking-tight rounded-none flex items-center justify-center gap-2 cursor-pointer group"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Case Study
                </button>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 border border-brand-border text-brand-charcoal hover:bg-brand-charcoal hover:text-white transition-all rounded-none flex items-center justify-center"
                >
                  <Github className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Slide-in Case Study Drawer Panel */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex justify-end">
              {/* Overlay Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="absolute inset-0 bg-black"
              />

              {/* Detail Drawer Sheet */}
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 30, stiffness: 200 }}
                className="relative w-full max-w-[750px] h-full bg-brand-bg shadow-2xl p-6 md:p-10 overflow-y-auto flex flex-col justify-between z-10 border-l border-brand-border"
              >
                <div>
                  {/* Top Nav inside Drawer */}
                  <div className="flex justify-between items-center border-b border-brand-border pb-4 mb-6">
                    <span className="font-mono text-xs text-brand-red font-bold uppercase tracking-wider">
                      // SECURITY WRITEUP & ARCHITECTURE
                    </span>
                    <div className="flex items-center gap-3">
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1.5 border border-brand-border text-xs font-semibold text-brand-charcoal hover:bg-brand-charcoal hover:text-white transition-colors flex items-center gap-1.5 bg-brand-card cursor-pointer"
                      >
                        <Github className="w-3.5 h-3.5" />
                        View Repository
                      </a>
                      <button
                        onClick={() => setSelectedProject(null)}
                        className="p-1 text-brand-charcoal hover:text-brand-red transition-colors cursor-pointer"
                      >
                        <X className="w-6 h-6" />
                      </button>
                    </div>
                  </div>

                  {/* Title and category */}
                  <span className="font-mono text-xs text-brand-gray uppercase tracking-widest block mb-1">
                    {selectedProject.category}
                  </span>
                  <h3 className="font-sans text-3xl font-black text-brand-charcoal tracking-tight mb-4">
                    {selectedProject.title}
                  </h3>

                  {/* Quick Summary Box */}
                  <p className="text-sm text-brand-gray leading-relaxed mb-6 border-l-4 border-brand-red pl-4 py-1 bg-brand-card">
                    {selectedProject.description}
                  </p>

                  {/* Details Layout */}
                  {selectedProject.id === "insecurebank" ? (
                    <InsecureBankWriteUp />
                  ) : selectedProject.id === "phishing" ? (
                    <PhishingKillChainWriteUp />
                  ) : selectedProject.id === "cybersec-framework" ? (
                    <CybersecFrameworkWriteUp />
                  ) : (
                    <div className="flex flex-col gap-6">
                      {/* Threat Model (Only for cybersecurity projects) */}
                      {selectedProject.caseStudy.threatModel && (
                        <div className="flex flex-col gap-2">
                          <h4 className="font-sans text-sm font-bold text-brand-charcoal uppercase tracking-wider flex items-center gap-1.5 border-b border-brand-border pb-1">
                            <ShieldAlert className="w-4 h-4 text-brand-red" />
                            Threat Vector & Model
                          </h4>
                          <p className="text-xs text-brand-gray leading-relaxed font-mono">
                            {selectedProject.caseStudy.threatModel}
                          </p>
                        </div>
                      )}

                      {/* Methodology */}
                      <div className="flex flex-col gap-2">
                        <h4 className="font-sans text-sm font-bold text-brand-charcoal uppercase tracking-wider flex items-center gap-1.5 border-b border-brand-border pb-1">
                          <Terminal className="w-4 h-4 text-brand-red" />
                          Engineering Methodology
                        </h4>
                        <ol className="list-decimal list-inside text-xs text-brand-gray flex flex-col gap-2 font-sans pl-1">
                          {selectedProject.caseStudy.methodology.map((m, idx) => (
                            <li key={idx} className="leading-relaxed">
                              {m}
                            </li>
                          ))}
                        </ol>
                      </div>

                      {/* Remediation Code Snip */}
                      {selectedProject.caseStudy.remediationCode && (
                        <div className="flex flex-col gap-2">
                          <h4 className="font-sans text-sm font-bold text-brand-charcoal uppercase tracking-wider flex items-center gap-1.5 border-b border-brand-border pb-1">
                            <Code className="w-4 h-4 text-brand-red" />
                            Remediation & Patch Blueprint
                          </h4>
                          <div className="bg-brand-charcoal text-zinc-300 p-4 rounded-none font-mono text-[11px] leading-relaxed overflow-x-auto whitespace-pre">
                            {selectedProject.caseStudy.remediationCode}
                          </div>
                        </div>
                      )}

                      {/* Post-remediation Outcome */}
                      <div className="flex flex-col gap-2">
                        <h4 className="font-sans text-sm font-bold text-brand-charcoal uppercase tracking-wider flex items-center gap-1.5 border-b border-brand-border pb-1">
                          <CheckCircle className="w-4 h-4 text-emerald-600" />
                          Audited Secure Outcome
                        </h4>
                        <p className="text-xs text-brand-gray leading-relaxed font-sans">
                          {selectedProject.caseStudy.outcome}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer in Drawer */}
                <div className="border-t border-brand-border pt-6 mt-8 flex justify-between items-center flex-wrap gap-4">
                  <span className="font-mono text-[10px] text-brand-gray">
                    SECURED BY SUBIN P &copy; 2026
                  </span>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setSelectedProject(null)}
                      className="px-4 py-2 bg-brand-red text-white text-xs font-semibold hover:bg-brand-crimson transition-colors"
                    >
                      Close Report
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
