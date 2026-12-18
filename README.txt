PUP Algo Lab - DSA Algorithm Simulator
=======================================
Algorithms: Bubble, Selection, Insertion, Quick, Counting, Radix, Merge (sorting);
Linear and Binary (searching).

HOW TO RUN
1. Unzip the folder.
2. Open index.html in any browser (no internet or server needed).

FOLDER STRUCTURE
PUP-ALGO/
  index.html
  css/style.css
  js/script.js
  README.txt

HOW TO USE
- Pick an algorithm on the left, then press Play (auto) or Step (one move at a time).
- New array / Size make random data. "Your own numbers" accepts 2-40 whole numbers (1-99).
- Searching algorithms use the Target box. Binary Search sorts the list first.
- "Random algorithm" picks one for you (handy for the "explain one random algorithm" part).

PRESENTATION TIPS (explain one algorithm, ~2 minutes)
1. What it does in one sentence (see the description on the page).
2. Run it on 8-10 bars with Step and narrate the message line.
3. State best / average / worst time and space complexity (shown on the page).
4. Say when you would use it (and when you would not).

ACCOUNTS, PASSWORD AND GROUP MEMBERS
- Create account: name, password (6+ characters), birthday (age is automatic) and gender.
  Next time, just Sign in with your name and password. Wrong password = no access.
- Passwords are never stored as plain text (salted PBKDF2 hash).
- Your profile and the "Our group" section (names, roles, photos) belong to your account.
- Accounts live in this browser (localStorage), so a different device starts empty.
  To use the same account on another device:
    1. Sign in, then press "Save account file" (top right).
    2. Copy the .json file to the other device.
    3. On its sign-in screen, use "Load your account file", then sign in with your password.
  Press "Save account file" again whenever you change photos or names.
- The file contains your group photos unencrypted. Keep it private.
- Open the site with Live Server (127.0.0.1) or localhost; passwords need a secure page.
- True automatic sync between devices needs an online database (e.g. Firebase).

START ANIMATION AND OPENING THE WEBSITE
- The page opens with a moving bubble-sort animation. Press Start (or Enter) to continue.
- Open the folder and double-click index.html. The website opens right away.
- Accounts are stored per web address. If you open index.html by double-click, it is a
  different address from Live Server (127.0.0.1:5500), so use "Load your account file"
  to bring your account over, or keep using the same way of opening it every time.
