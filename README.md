# US People Only - Job Eligibility Checker 🚫

A Chrome extension that helps international students quickly identify job postings with restrictive citizenship, visa, or security clearance requirements, saving valuable time during the job search.

![Version](https://img.shields.io/badge/version-1.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## 📋 Features

- ✅ **Two-Level Alert System**: Red warnings for hard restrictions, blue notices for F1/CPT/OPT mentions
- ✅ **Automatic Detection**: Identifies citizenship, green card, security clearance, and visa restrictions
- ✅ **Prominent Warning Banners**: Eye-catching banners at the top of job postings
- ✅ **Smart Highlighting**: Color-coded text highlighting (red for hard restrictions, blue for F1/OPT/CPT)
- ✅ **Real-time Updates**: Automatically re-scans when switching between job postings
- ✅ **Multi-platform Support**: Works on LinkedIn, Indeed, Glassdoor, and hundreds of company career sites
- ✅ **Performance Optimized**: Smart scanning without causing page lag or flickering

## 🎯 Two Alert Levels

### 🔴 Red Warning - Hard Restrictions
**Displays when position requires:**
- U.S. Citizenship
- Green Card / Permanent Resident status
- Security Clearance (Secret, Top Secret, TS/SCI)
- No Visa Sponsorship
- ITAR Compliance

**Banner Message:** "NOT FOR YOU - This position requires U.S. citizenship, green card, or Security Clearance"

### 🔵 Blue Notice - Soft Restrictions
**Displays when position mentions:**
- F1 visa limitations
- CPT (Curricular Practical Training)
- OPT (Optional Practical Training)
- International student eligibility requirements

**Banner Message:** "CHECK ELIGIBILITY - This position mentions F1, CPT, or OPT - carefully review the requirements"

## 🎨 Visual Design

- **Red restrictions**: Yellow highlight with red border
- **Blue restrictions**: Light blue highlight with blue border
- **Dismissible banners**: Click ✕ to close (highlights remain)
- **Responsive design**: Works on desktop and mobile browsers

## 🌐 Supported Platforms

The extension automatically detects job-related websites, including:

- **Major Job Boards**: LinkedIn, Indeed, Glassdoor
- **ATS Systems**: Greenhouse, Lever, Workday, Taleo, iCIMS, SmartRecruiters
- **Company Career Sites**: Any site with "career", "careers", "job", "jobs" in the URL
- **Government Sites**: USAJobs.gov

## 📦 Installation

### Method 1: Install from Chrome Web Store (Recommended)

_Coming soon - currently under review_

### Method 2: Install from Source (Developer Mode)

1. **Clone or download this repository**
```bash
git clone https://github.com/shqiw/us-people-only.git
```

2. **Open Chrome Extensions page**
   - Navigate to: `chrome://extensions/`
   - Or: Menu → Extensions → Manage Extensions

3. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top right corner

4. **Load the extension**
   - Click "Load unpacked"
   - Select the `us-people-only` folder
   - Click "Select"

5. **Done!**
   - The extension icon will appear in your browser toolbar
   - Browse job boards and the extension will automatically work

## 🚀 How to Use

1. **Install the extension** (no configuration needed)
2. **Browse job boards normally** - visit LinkedIn, Indeed, or any career site
3. **Open a job posting** - the extension automatically scans the page
4. **See instant alerts**:
   - 🔴 Red banner = Hard restriction (citizenship, clearance, etc.)
   - 🔵 Blue banner = Soft restriction (F1/CPT/OPT mentioned)
5. **Review highlighted text** to see exactly what was detected
6. **Click ✕** to dismiss the banner if desired

No clicking, no setup - it just works!

## 📸 Screenshots

### Red Warning Example (Hard Restrictions)
```
⚠️ NOT FOR YOU
This position requires U.S. citizenship, green card, or Security Clearance
```
Keywords like "U.S. Citizen", "Security Clearance", "No Sponsorship" are highlighted with yellow background and red border.

### Blue Notice Example (Soft Restrictions)
```
ℹ️ CHECK ELIGIBILITY
This position mentions F1, CPT, or OPT - carefully review the requirements
```
Keywords like "F1 visa", "CPT", "OPT" are highlighted with light blue background and blue border.

## 🔍 Detection Keywords

### Hard Restrictions (Red)
- **Citizenship**: US Citizen, U.S. Citizenship, United States Citizen, US Person
- **Permanent Residency**: Green Card Holder, Permanent Resident, Lawful Permanent Resident
- **Security Clearance**: Security Clearance, Secret, Top Secret, TS/SCI, Clearance Required
- **Sponsorship**: No Sponsorship, Will Not Sponsor, Cannot Sponsor
- **Export Control**: ITAR, Export Control Requirements

### Soft Restrictions (Blue)
- **F1 Visa**: F1 visa, F-1 visa, F1 student, students on F1
- **Work Authorization**: CPT, OPT, Curricular Practical Training, Optional Practical Training
- **Student Eligibility**: International students not eligible, Student visa holders not eligible

## 🛠️ Technical Details

- **Manifest V3** - Uses the latest Chrome extension standard
- **Content Scripts** - Injected into job-related pages only
- **Smart URL Detection** - Only runs on career/job-related websites
- **Performance Optimized** - Single scan per page, no repeated processing
- **Privacy-Focused** - Zero data collection, all processing happens locally

## 📊 Use Cases

### ✅ Perfect For
- International students on F1 visas
- OPT/CPT authorization holders
- Job seekers needing visa sponsorship
- Anyone navigating work authorization requirements
- Quickly filtering out ineligible positions

### ⚠️ Important Notes
- Extension detects common patterns but may not catch all variations
- Always read the full job description carefully
- Some restrictions may be negotiable - don't let soft restrictions discourage you
- Cannot detect requirements in PDF attachments or images

## 🤝 Contributing

Contributions are welcome! This is an open-source project.

### How to Contribute

1. Fork this repository
2. Create a feature branch: `git checkout -b feature/new-keyword`
3. Commit your changes: `git commit -m 'Add new detection pattern'`
4. Push to the branch: `git push origin feature/new-keyword`
5. Submit a Pull Request

### Contribution Ideas

- Add more detection keywords and patterns
- Support additional job boards or ATS systems
- Improve detection accuracy
- Enhance UI/UX design
- Add language translations
- Write better documentation

## 🐛 Bug Reports & Feature Requests

Found a bug or have an idea? [Submit an issue](https://github.com/shqiw/us-people-only/issues)

When reporting bugs, please include:
- Problem description
- Steps to reproduce
- Chrome version
- Extension version
- Screenshots (if applicable)
- Example job posting URL (if public)

## 📝 Changelog

### Version 1.0.0 (November 2024)
- ✨ Initial release
- 🔴 Red warning system for hard restrictions
- 🔵 Blue notice system for F1/CPT/OPT restrictions
- ✅ Support for major job boards and ATS systems
- ✅ Smart URL detection for career sites
- ✅ Real-time scanning and highlighting
- ✅ Performance optimizations

## 🔒 Privacy Policy

**Last Updated:** November 20, 2024

### Data Collection
**This extension does NOT collect, store, or transmit any personal data.**

### What the Extension Does
- Scans job posting text **locally** in your browser
- Highlights restrictive keywords on the page
- All text processing happens entirely on your device
- No data leaves your computer

### Permissions Explained
The extension requests broad site access (`https://*/*` and `http://*/*`) to:
- Work on various job boards (LinkedIn, Indeed, Glassdoor, etc.)
- Detect job-related websites automatically
- Highlight text on career pages

**We use these permissions ONLY to:**
- Read job posting text on career-related pages
- Insert warning banners and highlights
- No other data is accessed or collected

### Third-Party Services
This extension does NOT:
- Use analytics or tracking
- Connect to external servers
- Share data with third parties
- Store browsing history
- Access your personal information
- Track your job search activity

### Open Source
The complete source code is available on [GitHub](https://github.com/shqiw/us-people-only) for transparency.

### Changes to Privacy Policy
We will update this policy if our practices change. Check the "Last Updated" date above.

### Contact
Questions or concerns about privacy?
- Email: shqiw@gmail.com
- GitHub Issues: [Submit an issue](https://github.com/shqiw/us-people-only/issues)

## 📄 License

MIT License

Copyright (c) 2024 shqiw

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

## 🙏 Acknowledgments

Special thanks to:
- All international students who provided feedback
- Contributors who helped improve detection patterns
- The open-source community

## 📬 Contact & Support

- **GitHub**: [@shqiw](https://github.com/shqiw)
- **Email**: shqiw@gmail.com
- **Issues**: [Submit an issue](https://github.com/shqiw/us-people-only/issues)

---

## ⚠️ Disclaimer

This extension is provided as-is for informational purposes only. 

**Users should:**
- Carefully read complete job descriptions
- Verify eligibility requirements before applying
- Not rely solely on automated detection
- Understand that some restrictions may be negotiable

**The developer is not responsible for:**
- Missed job opportunities
- Incorrectly flagged positions
- Changes in company policies
- Immigration or legal matters

---

## 💡 Tips for International Students

- **Don't be discouraged by blue notices** - Many companies are flexible with F1/CPT/OPT
- **Read the full job description** - Context matters
- **Network with recruiters** - Sometimes policies can be discussed
- **Apply anyway if you're qualified** - Worst case, they say no
- **Use this tool to save time** - Focus on positions you're likely eligible for

---

**⭐ If this extension helps you, please:**
- Star this repository
- Share with other international students
- Leave feedback and suggestions
- Report any bugs you find

**Good luck with your job search!** 🎓💼🚀