// Check whether the current URL is a job-related site
function isJobRelatedSite() {
    const url = window.location.href.toLowerCase();
    const hostname = window.location.hostname.toLowerCase();

    // Check if URL or hostname contains job-related keywords
    const jobKeywords = [
        'career', 'careers',
        'job', 'jobs',
        'hiring', 'recruit', 'recruiting',
        'employment', 'work',
        'apply', 'application',
        'talent', 'opportunities'
    ];

    // Check hostname or path for keywords
    for (const keyword of jobKeywords) {
        if (hostname.includes(keyword) || url.includes(`/${keyword}`) || url.includes(keyword)) {
            return true;
        }
    }

    // Specific job sites and ATS systems
    const knownJobSites = [
        'linkedin.com',
        'indeed.com',
        'glassdoor.com',
        'greenhouse.io',
        'lever.co',
        'workday.com',
        'myworkdayjobs.com',
        'taleo.net',
        'icims.com',
        'smartrecruiters.com',
        'brassring.com',
        'successfactors.com',
        'ultipro.com',
        'bamboohr.com',
        'jobvite.com',
        'applytojob.com',
        'paycomonline.net',
        'usajobs.gov'
    ];

    for (const site of knownJobSites) {
        if (hostname.includes(site)) {
            return true;
        }
    }

    return false;
}

// If not a job site, exit
if (!isJobRelatedSite()) {
    console.log('Not a job-related site, extension inactive');
    throw new Error('Not a job site');
}

console.log('Job-related site detected, extension active');

// Global state
let currentUrl = location.href;
let hasScanned = false;
let lastScanContent = '';

// Check text for restrictive keywords and return categories
function checkForRestrictions(text) {
    const hardRestrictions = new Set();
    const softRestrictions = new Set();
    
    // Citizenship requirements (HARD)
    const citizenshipPatterns = [
        /\b(U\.?S\.?\s+citizen(ship)?|US\s+citizen(ship)?|United\s+States\s+citizen(ship)?)\b/gi,
        /\b(must\s+be\s+(a\s+)?U\.?S\.?\s+citizen|require(s|d)?\s+(a\s+)?U\.?S\.?\s+citizen(ship)?)\b/gi,
        /\b(U\.?S\.?\s+person|US\s+person)\b/gi
    ];
    
    // Green card requirements (HARD)
    const greenCardPatterns = [
        /\b(green\s+card\s+holder|permanent\s+resident|lawful\s+permanent\s+resident)\b/gi,
        /\b(U\.?S\.?\s+permanent\s+resident|US\s+permanent\s+resident)\b/gi
    ];
    
    // Security clearance requirements (HARD)
    const clearancePatterns = [
        /\b(security\s+clearance|active\s+clearance|secret\s+clearance|top\s+secret|TS\/SCI)\b/gi,
        /\b(must\s+(have|obtain|hold)\s+(a\s+)?security\s+clearance)\b/gi,
        /\b(clearance\s+(required|eligible))\b/gi
    ];
    
    // Sponsorship restrictions (HARD)
    const sponsorshipPatterns = [
        /\b(no\s+sponsorship|will\s+not\s+sponsor|cannot\s+sponsor|do\s+not\s+sponsor)\b/gi,
        /\b(sponsorship\s+(is\s+)?not\s+available)\b/gi,
        /\b(must\s+be\s+authorized\s+to\s+work|authorization\s+to\s+work\s+in\s+(the\s+)?U\.?S\.?)\b/gi
    ];
    
    // ITAR/Export control (HARD)
    const itarPatterns = [
        /\b(ITAR|export\s+control)\s+(requirements?|restrictions?|compliance)/gi
    ];
    
    // F1/Student visa restrictions (SOFT)
    const studentVisaPatterns = [
        /\b(F-?1\s+visa|F1\s+visa|F-?1\s+student)\b/gi,
        /\b(CPT)\b/gi,
        /\b(OPT)\b/gi,
        /\b(curricular\s+practical\s+training|optional\s+practical\s+training)\b/gi,
        /\b(students?\s+(on\s+)?F-?1|F-?1\s+students?)\b/gi,
        /\b(international\s+students?\s+(are\s+)?not\s+eligible)\b/gi,
        /\b(not\s+eligible\s+for\s+(international\s+)?students?)\b/gi,
        /\b(student\s+visa\s+holders?\s+(are\s+)?not\s+eligible)\b/gi,
        /\b(no\s+student\s+visa|cannot\s+accept\s+student\s+visa)\b/gi,
        /\b(recent\s+graduates?\s+on\s+F-?1)\b/gi
    ];
    
    // Check hard restrictions
    if (citizenshipPatterns.some(pattern => pattern.test(text))) {
        hardRestrictions.add('citizenship');
    }
    
    if (greenCardPatterns.some(pattern => pattern.test(text))) {
        hardRestrictions.add('green_card');
    }
    
    if (clearancePatterns.some(pattern => pattern.test(text))) {
        hardRestrictions.add('security_clearance');
    }
    
    if (sponsorshipPatterns.some(pattern => pattern.test(text))) {
        hardRestrictions.add('sponsorship');
    }
    
    if (itarPatterns.some(pattern => pattern.test(text))) {
        hardRestrictions.add('itar');
    }
    
    // Check soft restrictions
    if (studentVisaPatterns.some(pattern => pattern.test(text))) {
        softRestrictions.add('student_visa');
    }
    
    return {
        hasHardRestrictions: hardRestrictions.size > 0,
        hasSoftRestrictions: softRestrictions.size > 0,
        hardCategories: Array.from(hardRestrictions),
        softCategories: Array.from(softRestrictions),
        restrictionLevel: hardRestrictions.size > 0 ? 'hard' : (softRestrictions.size > 0 ? 'soft' : 'none')
    };
}

// Get all pattern matches for highlighting
function getAllMatches(text) {
    const allMatches = [];
    const allPatterns = [
        // Citizenship
        /\b(U\.?S\.?\s+citizen(ship)?|US\s+citizen(ship)?|United\s+States\s+citizen(ship)?)\b/gi,
        /\b(must\s+be\s+(a\s+)?U\.?S\.?\s+citizen|require(s|d)?\s+(a\s+)?U\.?S\.?\s+citizen(ship)?)\b/gi,
        /\b(U\.?S\.?\s+person|US\s+person)\b/gi,
        // Green card
        /\b(green\s+card\s+holder|permanent\s+resident|lawful\s+permanent\s+resident)\b/gi,
        /\b(U\.?S\.?\s+permanent\s+resident|US\s+permanent\s+resident)\b/gi,
        // Clearance
        /\b(security\s+clearance|active\s+clearance|secret\s+clearance|top\s+secret|TS\/SCI)\b/gi,
        /\b(must\s+(have|obtain|hold)\s+(a\s+)?security\s+clearance)\b/gi,
        /\b(clearance\s+(required|eligible))\b/gi,
        // Sponsorship
        /\b(no\s+sponsorship|will\s+not\s+sponsor|cannot\s+sponsor|do\s+not\s+sponsor)\b/gi,
        /\b(sponsorship\s+(is\s+)?not\s+available)\b/gi,
        /\b(must\s+be\s+authorized\s+to\s+work|authorization\s+to\s+work\s+in\s+(the\s+)?U\.?S\.?)\b/gi,
        // ITAR
        /\b(ITAR|export\s+control)\s+(requirements?|restrictions?|compliance)/gi,
        // Student visa
        /\b(F-?1\s+visa|F1\s+visa|F-?1\s+student)\b/gi,
        /\b(CPT)\b/gi,
        /\b(OPT)\b/gi,
        /\b(curricular\s+practical\s+training|optional\s+practical\s+training)\b/gi,
        /\b(students?\s+(on\s+)?F-?1|F-?1\s+students?)\b/gi,
        /\b(international\s+students?\s+(are\s+)?not\s+eligible)\b/gi,
        /\b(not\s+eligible\s+for\s+(international\s+)?students?)\b/gi,
        /\b(student\s+visa\s+holders?\s+(are\s+)?not\s+eligible)\b/gi,
        /\b(no\s+student\s+visa|cannot\s+accept\s+student\s+visa)\b/gi,
        /\b(recent\s+graduates?\s+on\s+F-?1)\b/gi
    ];
    
    allPatterns.forEach(pattern => {
        pattern.lastIndex = 0;
        const found = text.match(pattern);
        if (found) {
            allMatches.push(...found);
        }
    });
    
    return allMatches;
}

// Highlight matched text with different colors
function highlightText(node, matches, level) {
    const highlightClass = level === 'hard' ? 'job-restriction-highlight' : 'job-restriction-highlight-soft';
    
    if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent;
        let shouldReplace = false;

        for (const match of matches) {
            if (text.includes(match)) {
                shouldReplace = true;
                break;
            }
        }

        if (shouldReplace) {
            const span = document.createElement('span');
            let html = text;

            matches.forEach(match => {
                const regex = new RegExp(match.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
                html = html.replace(regex, `<mark class="${highlightClass}">$&</mark>`);
            });

            span.innerHTML = html;
            node.parentNode.replaceChild(span, node);
        }
    } else if (node.nodeType === Node.ELEMENT_NODE &&
        node.tagName !== 'SCRIPT' &&
        node.tagName !== 'STYLE' &&
        !node.classList.contains('job-restriction-banner') &&
        !node.classList.contains('job-restriction-banner-soft') &&
        !node.classList.contains('job-restriction-highlight') &&
        !node.classList.contains('job-restriction-highlight-soft')) {
        Array.from(node.childNodes).forEach(child => highlightText(child, matches, level));
    }
}

// Create warning banner
function createWarningBanner(level) {
    if (document.querySelector('.job-restriction-banner') || document.querySelector('.job-restriction-banner-soft')) {
        return;
    }

    const banner = document.createElement('div');
    banner.className = level === 'hard' ? 'job-restriction-banner' : 'job-restriction-banner-soft';
    
    if (level === 'hard') {
        banner.innerHTML = `
        <div class="banner-content">
          <span class="warning-icon">⚠️</span>
          <div class="banner-text">
            <strong>NOT FOR YOU</strong>
            <p>This position requires U.S. citizenship, green card, or Security Clearance</p>
          </div>
          <button class="banner-close" onclick="this.parentElement.parentElement.remove()">✕</button>
        </div>
      `;
    } else {
        banner.innerHTML = `
        <div class="banner-content">
          <span class="warning-icon">ℹ️</span>
          <div class="banner-text">
            <strong>CHECK ELIGIBILITY</strong>
            <p>This position mentions F1, CPT, or OPT - carefully review the requirements</p>
          </div>
          <button class="banner-close" onclick="this.parentElement.parentElement.remove()">✕</button>
        </div>
      `;
    }

    document.body.insertBefore(banner, document.body.firstChild);
}

// Clear previous results
function clearPreviousResults() {
    const oldBanner = document.querySelector('.job-restriction-banner');
    const oldBannerSoft = document.querySelector('.job-restriction-banner-soft');
    if (oldBanner) oldBanner.remove();
    if (oldBannerSoft) oldBannerSoft.remove();

    const highlights = document.querySelectorAll('.job-restriction-highlight, .job-restriction-highlight-soft');
    highlights.forEach(highlight => {
        const text = document.createTextNode(highlight.textContent);
        highlight.parentNode.replaceChild(text, highlight);
    });
}

// Main detection function
function scanJobPage() {
    const bodyText = document.body.innerText;

    if (bodyText === lastScanContent) {
        return;
    }

    lastScanContent = bodyText;
    const result = checkForRestrictions(bodyText);

    if (result.restrictionLevel !== 'none') {
        if (result.hasHardRestrictions) {
            console.log('Hard restrictions:', result.hardCategories.join(', '));
            createWarningBanner('hard');
            const allMatches = getAllMatches(bodyText);
            highlightText(document.body, allMatches, 'hard');
        } else if (result.hasSoftRestrictions) {
            console.log('Soft restrictions (F1/CPT/OPT):', result.softCategories.join(', '));
            createWarningBanner('soft');
            const allMatches = getAllMatches(bodyText);
            highlightText(document.body, allMatches, 'soft');
        }
    } else {
        console.log('No restrictions detected');
    }

    hasScanned = true;
}

// Initial scan
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(scanJobPage, 1000);
    });
} else {
    setTimeout(scanJobPage, 1000);
}

// Monitor URL changes
setInterval(() => {
    const newUrl = location.href;
    if (newUrl !== currentUrl) {
        console.log('URL changed, rescanning...');
        currentUrl = newUrl;
        hasScanned = false;
        lastScanContent = '';
        clearPreviousResults();
        setTimeout(() => {
            if (!hasScanned) {
                scanJobPage();
            }
        }, 2000);
    }
}, 500);

// Browser navigation
window.addEventListener('popstate', () => {
    console.log('Browser navigation detected');
    currentUrl = location.href;
    hasScanned = false;
    lastScanContent = '';
    clearPreviousResults();
    setTimeout(scanJobPage, 2000);
});