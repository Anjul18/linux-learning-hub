/* =========================================
   TuxTrail Linux MCQ Question Bank
   Set 1: Linux Fundamentals
========================================= */

const questions = [

    {
        id: 1,
        question: "Which command displays the current working directory?",
        options: ["ls", "pwd", "cd", "whoami"],
        answer: "pwd",
        explanation: "The pwd command displays the present working directory.",
        topic: "Linux Fundamentals",
        difficulty: "Beginner"
    },

    {
        id: 2,
        question: "Which command lists files and directories?",
        options: ["mkdir", "touch", "ls", "cat"],
        answer: "ls",
        explanation: "The ls command lists directory contents.",
        topic: "Linux Commands",
        difficulty: "Beginner"
    },

    {
        id: 3,
        question: "Which command creates a new directory?",
        options: ["rmdir", "mkdir", "rm", "cp"],
        answer: "mkdir",
        explanation: "The mkdir command creates directories.",
        topic: "File Management",
        difficulty: "Beginner"
    },

    {
        id: 4,
        question: "Which command creates an empty file?",
        options: ["touch", "cat", "less", "pwd"],
        answer: "touch",
        explanation: "The touch command can create an empty file if it does not exist.",
        topic: "File Management",
        difficulty: "Beginner"
    },

    {
        id: 5,
        question: "Which command displays the contents of a file?",
        options: ["chmod", "cat", "mv", "rmdir"],
        answer: "cat",
        explanation: "The cat command displays file contents.",
        topic: "File Management",
        difficulty: "Beginner"
    },

    {
        id: 6,
        question: "Which command changes the current directory?",
        options: ["pwd", "cd", "ls", "find"],
        answer: "cd",
        explanation: "The cd command changes the current working directory.",
        topic: "Linux Commands",
        difficulty: "Beginner"
    },

    {
        id: 7,
        question: "Which command removes a file?",
        options: ["rm", "mkdir", "touch", "cp"],
        answer: "rm",
        explanation: "The rm command removes files.",
        topic: "File Management",
        difficulty: "Beginner"
    },

    {
        id: 8,
        question: "Which command copies files or directories?",
        options: ["mv", "cp", "rm", "pwd"],
        answer: "cp",
        explanation: "The cp command copies files and directories.",
        topic: "File Management",
        difficulty: "Beginner"
    },

    {
        id: 9,
        question: "Which command moves or renames a file?",
        options: ["cp", "mv", "cat", "touch"],
        answer: "mv",
        explanation: "The mv command moves files and can also rename them.",
        topic: "File Management",
        difficulty: "Beginner"
    },

    {
        id: 10,
        question: "Which command displays the currently logged-in username?",
        options: ["hostname", "whoami", "uname", "date"],
        answer: "whoami",
        explanation: "The whoami command displays the effective username.",
        topic: "Linux Commands",
        difficulty: "Beginner"
    },

    {
        id: 11,
        question: "Which directory is the root directory in Linux?",
        options: ["/home", "/root", "/", "/etc"],
        answer: "/",
        explanation: "The forward slash represents the root of the Linux filesystem.",
        topic: "Linux Fundamentals",
        difficulty: "Beginner"
    },

    {
        id: 12,
        question: "Which directory commonly stores system configuration files?",
        options: ["/etc", "/tmp", "/boot", "/media"],
        answer: "/etc",
        explanation: "The /etc directory contains system-wide configuration files.",
        topic: "Linux Directory Structure",
        difficulty: "Beginner"
    },

    {
        id: 13,
        question: "Which command displays the Linux kernel information?",
        options: ["uname -r", "whoami", "pwd", "ls -l"],
        answer: "uname -r",
        explanation: "The uname -r command displays the kernel release version.",
        topic: "Linux Commands",
        difficulty: "Beginner"
    },

    {
        id: 14,
        question: "Which command displays the current date and time?",
        options: ["cal", "date", "time", "clock"],
        answer: "date",
        explanation: "The date command displays the system date and time.",
        topic: "Linux Commands",
        difficulty: "Beginner"
    },

    {
        id: 15,
        question: "Which command searches for files and directories?",
        options: ["grep", "find", "sed", "echo"],
        answer: "find",
        explanation: "The find command searches for files and directories based on specified conditions.",
        topic: "File Searching",
        difficulty: "Beginner"
    },

    {
        id: 16,
        question: "Which command displays the first lines of a file?",
        options: ["tail", "head", "less", "wc"],
        answer: "head",
        explanation: "The head command displays the beginning of a file.",
        topic: "File Management",
        difficulty: "Beginner"
    },

    {
        id: 17,
        question: "Which command displays the last lines of a file?",
        options: ["head", "tail", "sort", "cut"],
        answer: "tail",
        explanation: "The tail command displays the end of a file.",
        topic: "File Management",
        difficulty: "Beginner"
    },

    {
        id: 18,
        question: "Which command counts lines, words and characters?",
        options: ["wc", "grep", "sed", "awk"],
        answer: "wc",
        explanation: "The wc command counts lines, words and bytes or characters.",
        topic: "Linux Commands",
        difficulty: "Beginner"
    },

    {
        id: 19,
        question: "Which command displays running processes?",
        options: ["ps", "df", "du", "free"],
        answer: "ps",
        explanation: "The ps command displays information about active processes.",
        topic: "Process Management",
        difficulty: "Beginner"
    },

    {
        id: 20,
        question: "Which command displays filesystem disk space usage?",
        options: ["du", "df", "free", "lsblk"],
        answer: "df",
        explanation: "The df command reports filesystem disk space usage.",
        topic: "Storage Management",
        difficulty: "Beginner"
    }

];
