/* ==========================================
   TUXTRAIL - LINUX MCQ QUESTION BANK
   File: mcqs/js/questions.js
========================================== */

const questionBank = [

    // ======================================
    // LINUX FUNDAMENTALS
    // ======================================

    {
        id: 1,
        topic: "fundamentals",
        category: "Linux Fundamentals",
        difficulty: "beginner",
        type: "single_select",
        question: "Which component is the core of the Linux operating system?",
        options: [
            "Shell",
            "Kernel",
            "Terminal",
            "Desktop Environment"
        ],
        correctAnswer: ["B"],
        explanation: "The kernel is the core component of Linux. It manages hardware, memory, processes and system resources.",
        hint: "Think about the component that directly manages hardware."
    },

    {
        id: 2,
        topic: "fundamentals",
        category: "Linux Fundamentals",
        difficulty: "beginner",
        type: "single_select",
        question: "Which command displays the current Linux kernel version?",
        options: [
            "uname -r",
            "whoami",
            "pwd",
            "hostname"
        ],
        correctAnswer: ["A"],
        explanation: "uname -r displays the currently running Linux kernel release.",
        hint: "Consider the command used to display system information."
    },

    {
        id: 3,
        topic: "fundamentals",
        category: "Linux Fundamentals",
        difficulty: "intermediate",
        type: "single_select",
        question: "Which directory contains essential system binaries required during boot?",
        options: [
            "/home",
            "/boot",
            "/etc",
            "/usr/share"
        ],
        correctAnswer: ["B"],
        explanation: "/boot stores important boot-related files, including kernel and initramfs images.",
        hint: "Think about the directory specifically associated with system startup."
    },

    {
        id: 4,
        topic: "fundamentals",
        category: "Linux Fundamentals",
        difficulty: "beginner",
        type: "true_false",
        question: "Linux is a Unix-like operating system.",
        options: [
            "True",
            "False"
        ],
        correctAnswer: ["A"],
        explanation: "Linux follows Unix-like design principles, although it is not derived from the original Unix source code.",
        hint: "Consider Linux's historical design and architecture."
    },


    // ======================================
    // LINUX COMMANDS
    // ======================================

    {
        id: 5,
        topic: "commands",
        category: "Linux Commands",
        difficulty: "beginner",
        type: "single_select",
        question: "Which command displays the current working directory?",
        options: [
            "ls",
            "pwd",
            "cd",
            "mkdir"
        ],
        correctAnswer: ["B"],
        explanation: "pwd prints the absolute path of the current working directory.",
        hint: "Think about the command that prints a directory path."
    },

    {
        id: 6,
        topic: "commands",
        category: "Linux Commands",
        difficulty: "beginner",
        type: "single_select",
        question: "Which command displays hidden files along with detailed information?",
        options: [
            "ls -lh",
            "ls -a",
            "ls -la",
            "ls -R"
        ],
        correctAnswer: ["C"],
        explanation: "ls -la displays hidden files and detailed file information.",
        hint: "Combine the options for hidden files and long listing."
    },

    {
        id: 7,
        topic: "commands",
        category: "Linux Commands",
        difficulty: "intermediate",
        type: "single_select",
        question: "Which command searches for the word 'error' inside a file?",
        options: [
            "find error file",
            "grep error file",
            "sed error file",
            "locate error file"
        ],
        correctAnswer: ["B"],
        explanation: "grep searches text patterns inside files.",
        hint: "Think about the standard text-search utility."
    },

    {
        id: 8,
        topic: "commands",
        category: "Linux Commands",
        difficulty: "advanced",
        type: "single_select",
        question: "Which command displays lines containing 'root' without considering letter case?",
        options: [
            "grep -v root /etc/passwd",
            "grep -n root /etc/passwd",
            "grep -i root /etc/passwd",
            "grep -c root /etc/passwd"
        ],
        correctAnswer: ["C"],
        explanation: "grep -i performs a case-insensitive search.",
        hint: "Look for the grep option associated with ignoring case."
    },

    {
        id: 9,
        topic: "commands",
        category: "Linux Commands",
        difficulty: "intermediate",
        type: "single_select",
        question: "Which command displays the last 20 lines of a file?",
        options: [
            "head -20 file",
            "tail -20 file",
            "cat -20 file",
            "less -20 file"
        ],
        correctAnswer: ["B"],
        explanation: "tail -20 displays the final 20 lines of a file.",
        hint: "Consider the command used to inspect the end of a file."
    },


    // ======================================
    // FILE MANAGEMENT
    // ======================================

    {
        id: 10,
        topic: "file-management",
        category: "File Management",
        difficulty: "beginner",
        type: "single_select",
        question: "Which command creates a new directory?",
        options: [
            "touch",
            "mkdir",
            "rmdir",
            "cp"
        ],
        correctAnswer: ["B"],
        explanation: "mkdir creates directories in Linux.",
        hint: "The command name is an abbreviation related to making directories."
    },

    {
        id: 11,
        topic: "file-management",
        category: "File Management",
        difficulty: "intermediate",
        type: "single_select",
        question: "Which command creates a symbolic link?",
        options: [
            "ln file link",
            "ln -s file link",
            "cp -s file link",
            "link -h file"
        ],
        correctAnswer: ["B"],
        explanation: "ln -s creates a symbolic link pointing to another file or directory.",
        hint: "Look at the option that creates a symbolic rather than hard link."
    },

    {
        id: 12,
        topic: "file-management",
        category: "File Management",
        difficulty: "intermediate",
        type: "single_select",
        question: "Which command creates a gzip-compressed tar archive?",
        options: [
            "tar -cvf backup.tar files",
            "tar -czvf backup.tar.gz files",
            "gzip -d backup.tar.gz",
            "unzip backup.tar"
        ],
        correctAnswer: ["B"],
        explanation: "tar -czvf creates a gzip-compressed archive. The z option enables gzip compression.",
        hint: "Remember the tar option used for gzip compression."
    },


    // ======================================
    // USERS AND GROUPS
    // ======================================

    {
        id: 13,
        topic: "users-groups",
        category: "User & Group Management",
        difficulty: "beginner",
        type: "single_select",
        question: "Which command creates a new Linux user?",
        options: [
            "userdel",
            "usermod",
            "useradd",
            "passwd"
        ],
        correctAnswer: ["C"],
        explanation: "useradd creates a new user account.",
        hint: "Choose the command used to add an account."
    },

    {
        id: 14,
        topic: "users-groups",
        category: "User & Group Management",
        difficulty: "intermediate",
        type: "single_select",
        question: "Which command adds user anjul to the supplementary group developers without removing existing supplementary groups?",
        options: [
            "usermod -G developers anjul",
            "usermod -aG developers anjul",
            "groupadd anjul developers",
            "gpasswd -d anjul developers"
        ],
        correctAnswer: ["B"],
        explanation: "usermod -aG appends the specified supplementary group while preserving existing supplementary memberships.",
        hint: "Consider the option that appends rather than replaces group membership."
    },


    // ======================================
    // PERMISSIONS AND ACL
    // ======================================

    {
        id: 15,
        topic: "permissions",
        category: "Permissions & ACL",
        difficulty: "beginner",
        type: "single_select",
        question: "What numeric permission represents read, write and execute?",
        options: [
            "4",
            "5",
            "6",
            "7"
        ],
        correctAnswer: ["D"],
        explanation: "Read equals 4, write equals 2 and execute equals 1. Therefore, 4 + 2 + 1 = 7.",
        hint: "Add the numeric values of all three permissions."
    },

    {
        id: 16,
        topic: "permissions",
        category: "Permissions & ACL",
        difficulty: "intermediate",
        type: "single_select",
        question: "Which command displays ACL entries for a file?",
        options: [
            "chmod",
            "getfacl",
            "setfacl",
            "chown"
        ],
        correctAnswer: ["B"],
        explanation: "getfacl displays Access Control List entries for files and directories.",
        hint: "Identify the command used to retrieve ACL information."
    },

    {
        id: 17,
        topic: "permissions",
        category: "Permissions & ACL",
        difficulty: "advanced",
        type: "single_select",
        question: "What is the numeric value of the SUID permission bit?",
        options: [
            "1000",
            "2000",
            "4000",
            "7000"
        ],
        correctAnswer: ["C"],
        explanation: "SUID has the special permission value 4000.",
        hint: "Compare the three special permission bits."
    },


    // ======================================
    // STORAGE MANAGEMENT
    // ======================================

    {
        id: 18,
        topic: "storage",
        category: "Storage Management",
        difficulty: "beginner",
        type: "single_select",
        question: "Which command displays mounted filesystem disk usage in human-readable format?",
        options: [
            "lsblk",
            "df -h",
            "fdisk -l",
            "free -h"
        ],
        correctAnswer: ["B"],
        explanation: "df -h displays filesystem disk usage in human-readable units.",
        hint: "Think about the command used to report filesystem space."
    },

    {
        id: 19,
        topic: "storage",
        category: "Storage Management",
        difficulty: "intermediate",
        type: "single_select",
        question: "Which file stores persistent filesystem mount configurations?",
        options: [
            "/etc/passwd",
            "/etc/fstab",
            "/etc/hosts",
            "/etc/group"
        ],
        correctAnswer: ["B"],
        explanation: "/etc/fstab contains filesystem mounting configuration used during system startup and by mount operations.",
        hint: "Look for the filesystem table configuration file."
    },


    // ======================================
    // LVM
    // ======================================

    {
        id: 20,
        topic: "lvm",
        category: "Logical Volume Management",
        difficulty: "intermediate",
        type: "single_select",
        question: "What does PV stand for in LVM?",
        options: [
            "Physical Volume",
            "Primary Volume",
            "Partition Volume",
            "Protected Volume"
        ],
        correctAnswer: ["A"],
        explanation: "PV stands for Physical Volume. It is the storage device or partition initialized for LVM.",
        hint: "Think about the physical storage layer in LVM."
    },

    {
        id: 21,
        topic: "lvm",
        category: "Logical Volume Management",
        difficulty: "advanced",
        type: "single_select",
        question: "Which command creates a volume group named antmanvg using /dev/sdb?",
        options: [
            "pvcreate antmanvg /dev/sdb",
            "vgcreate antmanvg /dev/sdb",
            "lvcreate antmanvg /dev/sdb",
            "mkfs antmanvg /dev/sdb"
        ],
        correctAnswer: ["B"],
        explanation: "vgcreate creates a volume group using initialized physical volumes.",
        hint: "Identify the command associated with creating volume groups."
    },


    // ======================================
    // PROCESS MANAGEMENT
    // ======================================

    {
        id: 22,
        topic: "process-management",
        category: "Process Management",
        difficulty: "beginner",
        type: "single_select",
        question: "Which command displays running processes?",
        options: [
            "ps",
            "pwd",
            "df",
            "mkdir"
        ],
        correctAnswer: ["A"],
        explanation: "ps displays information about currently running processes.",
        hint: "Think about the standard process status command."
    },

    {
        id: 23,
        topic: "process-management",
        category: "Process Management",
        difficulty: "intermediate",
        type: "single_select",
        question: "Which command sends a termination signal to process ID 1234?",
        options: [
            "kill 1234",
            "ps 1234",
            "top 1234",
            "jobs 1234"
        ],
        correctAnswer: ["A"],
        explanation: "kill 1234 sends the default SIGTERM signal to process ID 1234.",
        hint: "Consider the command used to send signals to processes."
    },


    // ======================================
    // NETWORKING
    // ======================================

    {
        id: 24,
        topic: "networking",
        category: "Linux Networking",
        difficulty: "beginner",
        type: "single_select",
        question: "Which command displays IP addresses assigned to network interfaces?",
        options: [
            "ip addr",
            "df -h",
            "ls -l",
            "free -m"
        ],
        correctAnswer: ["A"],
        explanation: "ip addr displays IP addressing information for network interfaces.",
        hint: "Think about the modern Linux IP networking utility."
    },

    {
        id: 25,
        topic: "networking",
        category: "Linux Networking",
        difficulty: "intermediate",
        type: "single_select",
        question: "Which protocol translates domain names into IP addresses?",
        options: [
            "DHCP",
            "DNS",
            "FTP",
            "SSH"
        ],
        correctAnswer: ["B"],
        explanation: "DNS resolves domain names into IP addresses.",
        hint: "Think about domain name resolution."
    },


    // ======================================
    // JOB SCHEDULING
    // ======================================

    {
        id: 26,
        topic: "job-scheduling",
        category: "Job Scheduling",
        difficulty: "beginner",
        type: "single_select",
        question: "Which command opens the current user's crontab for editing?",
        options: [
            "cron -e",
            "crontab -e",
            "anacron -e",
            "systemctl cron"
        ],
        correctAnswer: ["B"],
        explanation: "crontab -e opens the current user's crontab file for editing.",
        hint: "Consider the standard command-line interface for cron jobs."
    },


    // ======================================
    // SHELL SCRIPTING
    // ======================================

    {
        id: 27,
        topic: "shell-scripting",
        category: "Shell Scripting",
        difficulty: "beginner",
        type: "single_select",
        question: "Which line is commonly used as the Bash script interpreter declaration?",
        options: [
            "#!/bin/bash",
            "#!/etc/bash",
            "//bin/bash",
            "<bash>"
        ],
        correctAnswer: ["A"],
        explanation: "#!/bin/bash is the shebang that specifies Bash as the script interpreter.",
        hint: "Think about the special first line of an executable script."
    },

    {
        id: 28,
        topic: "shell-scripting",
        category: "Shell Scripting",
        difficulty: "intermediate",
        type: "single_select",
        question: "Which special variable stores the exit status of the most recently completed command?",
        options: [
            "$$",
            "$0",
            "$?",
            "$#"
        ],
        correctAnswer: ["C"],
        explanation: "$? stores the exit status of the most recently completed foreground command.",
        hint: "Look for the special variable used to check command success or failure."
    },


    // ======================================
    // SECURITY
    // ======================================

    {
        id: 29,
        topic: "security",
        category: "Linux Security",
        difficulty: "intermediate",
        type: "single_select",
        question: "What is the primary purpose of SELinux?",
        options: [
            "Disk partitioning",
            "Mandatory Access Control",
            "Package installation",
            "Network address assignment"
        ],
        correctAnswer: ["B"],
        explanation: "SELinux provides Mandatory Access Control to enforce security policies.",
        hint: "Consider the security control mechanism it implements."
    },


    // ======================================
    // PYTHON FOR LINUX
    // ======================================

    {
        id: 30,
        topic: "python-linux",
        category: "Python for Linux",
        difficulty: "beginner",
        type: "single_select",
        question: "Which Python module provides functions for interacting with the operating system?",
        options: [
            "math",
            "random",
            "os",
            "json"
        ],
        correctAnswer: ["C"],
        explanation: "The os module provides functions for interacting with operating-system features.",
        hint: "Think about the module whose name refers to the operating system."
    },


    // ======================================
    // DEVOPS
    // ======================================

    {
        id: 31,
        topic: "docker",
        category: "Docker",
        difficulty: "beginner",
        type: "single_select",
        question: "Which command lists running Docker containers?",
        options: [
            "docker images",
            "docker ps",
            "docker build",
            "docker pull"
        ],
        correctAnswer: ["B"],
        explanation: "docker ps lists running containers. docker ps -a also includes stopped containers.",
        hint: "Think about the command that displays container processes."
    },

    {
        id: 32,
        topic: "git",
        category: "Git & Version Control",
        difficulty: "beginner",
        type: "single_select",
        question: "Which command initializes a new Git repository in the current directory?",
        options: [
            "git push",
            "git clone",
            "git init",
            "git commit"
        ],
        correctAnswer: ["C"],
        explanation: "git init initializes a new Git repository in the current directory.",
        hint: "Think about the command used to initialize a repository."
    },


    // ======================================
    // CLOUD
    // ======================================

    {
        id: 33,
        topic: "cloud",
        category: "Cloud Technologies",
        difficulty: "beginner",
        type: "single_select",
        question: "What does IaaS stand for in cloud computing?",
        options: [
            "Infrastructure as a Service",
            "Internet as a System",
            "Integration as a Software",
            "Information as a Service"
        ],
        correctAnswer: ["A"],
        explanation: "IaaS stands for Infrastructure as a Service. It provides virtualized computing resources over a network.",
        hint: "Think about cloud infrastructure delivered as a service."
    }

];


/* ==========================================
   QUESTION BANK UTILITIES
========================================== */

function getAllQuestions() {
    return [...questionBank];
}

function getQuestionsByTopic(topic) {

    if (topic === "all") {
        return getAllQuestions();
    }

    return questionBank.filter(question => question.topic === topic);
}

function getQuestionsByDifficulty(difficulty) {

    if (difficulty === "all") {
        return getAllQuestions();
    }

    return questionBank.filter(
        question => question.difficulty === difficulty
    );
}

function getQuestionsByType(type) {

    if (type === "all") {
        return getAllQuestions();
    }

    return questionBank.filter(question => question.type === type);
}

function getQuestionCount() {
    return questionBank.length;
}

function getRandomQuestions(questions, count) {

    const shuffled = [...questions];

    for (let i = shuffled.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];

    }

    return shuffled.slice(0, count);
}


/* ==========================================
   DATA VALIDATION
========================================== */

function validateQuestionBank() {

    const ids = new Set();

    return questionBank.every(question => {

        if (ids.has(question.id)) {
            console.error("Duplicate question ID:", question.id);
            return false;
        }

        ids.add(question.id);

        if (
            !question.topic ||
            !question.category ||
            !question.difficulty ||
            !question.type ||
            !question.question ||
            !Array.isArray(question.options) ||
            !Array.isArray(question.correctAnswer) ||
            !question.explanation
        ) {
            console.error("Invalid question:", question.id);
            return false;
        }

        const expectedOptions =
            question.type === "true_false" ? 2 : 4;

        if (question.options.length !== expectedOptions) {
            console.error("Invalid option count:", question.id);
            return false;
        }

        const validAnswers = ["A", "B", "C", "D"];

        if (
            question.correctAnswer.length === 0 ||
            question.correctAnswer.some(
                answer => !validAnswers.includes(answer)
            )
        ) {
            console.error("Invalid correct answer:", question.id);
            return false;
        }

        if (
            question.type === "single_select" &&
            question.correctAnswer.length !== 1
        ) {
            console.error("Single-choice question must have one answer:", question.id);
            return false;
        }

        if (
            question.type === "true_false" &&
            !["A", "B"].includes(question.correctAnswer[0])
        ) {
            console.error("Invalid true/false answer:", question.id);
            return false;
        }

        return true;

    });

}

if (!validateQuestionBank()) {
    console.error("TuxTrail question bank validation failed.");
} else {
    console.log(
        "TuxTrail question bank loaded:",
        getQuestionCount(),
        "questions"
    );
}
