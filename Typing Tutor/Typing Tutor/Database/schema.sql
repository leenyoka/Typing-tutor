-- SQLite schema for Typing Tutor, replacing the Access .mdb (Jet OLEDB is not usable on .NET 8).
-- Column names/types mirror the original TouchTyping.mdb tables exactly (verified via ODBC schema
-- introspection against the source .mdb), so BussinessLayer/DataAccess.cs SQL needed minimal changes.

CREATE TABLE Users (
    Username TEXT PRIMARY KEY,
    Password TEXT
);

CREATE TABLE Skills (
    SkillID TEXT PRIMARY KEY,
    Skillname TEXT
);

CREATE TABLE UserSkills (
    Username TEXT NOT NULL,
    SkillID TEXT NOT NULL,
    Speed TEXT,
    Accuracy TEXT,
    PRIMARY KEY (Username, SkillID)
);

CREATE TABLE Tests (
    TestID INTEGER PRIMARY KEY,
    TotalNumberOfKeyStrokes TEXT,
    NumberOfIncorrectKeyStrokes TEXT,
    Duration TEXT,
    SkillID TEXT,
    Testdate TEXT,
    Testtime TEXT,
    Username TEXT
);

CREATE TABLE Files (
    FileID INTEGER PRIMARY KEY AUTOINCREMENT,
    Filename TEXT,
    Location TEXT,
    SkillID TEXT
);

CREATE TABLE ManageOptions (
    moName TEXT PRIMARY KEY,
    moValue TEXT
);

CREATE TABLE Usersettings (
    Username TEXT NOT NULL,
    moName TEXT NOT NULL,
    moValue TEXT,
    PRIMARY KEY (Username, moName)
);

CREATE TABLE TestDifficultKeys (
    TestID INTEGER,
    Keyname TEXT
);
CREATE INDEX IX_TestDifficultKeys_TestID ON TestDifficultKeys (TestID);

CREATE TABLE PracticeDifficultKeys (
    Username TEXT,
    SkillID TEXT,
    Keyname TEXT
);
CREATE INDEX IX_PracticeDifficultKeys_Username ON PracticeDifficultKeys (Username);

-- Legacy table: present in the original .mdb (66 rows) but no BussinessLayer/DataAccess method
-- ever reads or writes it (grepped: zero references to a "DifficultKeys" table in DataAccess.cs,
-- only "TestDifficultKeys"/"PracticeDifficultKeys"). Kept only so the data migration is lossless.
CREATE TABLE DifficultKeys (
    Keyname TEXT
);
