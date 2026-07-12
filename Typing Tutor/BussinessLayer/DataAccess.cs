using System;
using System.Collections.Generic;
using System.IO;
using Microsoft.Data.Sqlite;

namespace BussinessLayer
{
    public class DataAccess
    {
        #region Members
        private string connectionString;

        public DataAccess()
        {
            string dbPath = Path.Combine(AppContext.BaseDirectory, "Database", "TouchTyping.db");
            ConnectionString = "Data Source=" + dbPath;
        }

        public string ConnectionString
        {
            get { return connectionString; }
            set { connectionString = value; }
        }
        #endregion Members

        #region insert
        #region Insert User
        public void InsertUser(User user)
        {

            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string insertCommand = "INSERT INTO Users ([Username], [Password]) " +
                    "VALUES(@Username, @Password)";
                SqliteCommand cmd = new SqliteCommand(insertCommand, con);
                cmd.Parameters.AddWithValue("@Username", user.Username);
                cmd.Parameters.AddWithValue("@Password", user.Password);

                try
                {
                    con.Open();
                    cmd.ExecuteNonQuery();
                }
                catch (Exception ex)
                {
                    throw new ApplicationException("Could not insert User", ex);
                }
            }
        }
        #endregion Insert User

        #region Insert UserSkill
        public void InsertUserSkill(UserSkill userSkill)
        {

            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string insertCommand = "INSERT INTO UserSkills([Username], [SkillID] , [Speed], [Accuracy])" +
                    "VALUES(@Username, @SkillID, @Speed, @Accuracy)";
                SqliteCommand cmd = new SqliteCommand(insertCommand, con);
                cmd.Parameters.AddWithValue("@Username", userSkill.UserName);
                cmd.Parameters.AddWithValue("@SkillID", userSkill.SkillID);
                cmd.Parameters.AddWithValue("@Speed", userSkill.Speed);
                cmd.Parameters.AddWithValue("@Accuracy", userSkill.Accuracy);

                try
                {
                    con.Open();
                    cmd.ExecuteNonQuery();
                }
                catch (Exception ex)
                {
                    throw new ApplicationException("Could not insert User skill", ex);
                }
            }
        }
        #endregion Insert  UserSkill

        #region Insert Skill
        public void InsertSkill(Skill skill)
        {

            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string insertCommand = "INSERT INTO Skills([SkillID], [Skillname])" +
                    "VALUES(@SkillID, @Skillname)";
                SqliteCommand cmd = new SqliteCommand(insertCommand, con);
                cmd.Parameters.AddWithValue("@SkillID", skill.SkillID);
                cmd.Parameters.AddWithValue("@Skillname", skill.SkillName);

                try
                {
                    con.Open();
                    cmd.ExecuteNonQuery();
                }
                catch (Exception ex)
                {
                    throw new ApplicationException("Could not insert skill", ex);
                }
            }
        }
        #endregion Insert Skill

        #region Insert Test
        public void InsertTest(Test test)
        {

            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string insertCommand = "INSERT INTO Tests([TestID], [TotalNumberOfKeyStrokes]," +
                " [NumberOfIncorrectKeyStrokes], [Duration], [SkillID], [Testdate], [Testtime], [Username])" +
                    " VALUES(@TestID, @TotalNumberOfKeyStrokes," +
                "@NumberOfIncorrectKeyStrokes, @Duration, @SkillID, @Date, @Time, @Username)";


                SqliteCommand cmd = new SqliteCommand(insertCommand, con);
                cmd.Parameters.AddWithValue("@TestID", test.TestID);
                cmd.Parameters.AddWithValue("@TotalNumberOfKeyStrokes", test.TotalNumberOfKeyStrokes);
                cmd.Parameters.AddWithValue("@NumberOfIncorrectKeyStrokes", test.NumberOfinccorrectKeyStrokes);
                cmd.Parameters.AddWithValue("@Duration", test.Duration);
                cmd.Parameters.AddWithValue("@SkillID", test.SkillID);
                cmd.Parameters.AddWithValue("@Date", test.Date);
                cmd.Parameters.AddWithValue("@Time", test.Time);
                cmd.Parameters.AddWithValue("@Username", test.Username);


                try
                {
                    con.Open();
                    cmd.ExecuteNonQuery();

                }
                catch (Exception ex)
                {
                    throw new ApplicationException("Could not insert Test", ex);
                }
            }
        }
        #endregion Insert Test

        #region Insert Mode
        public void InsertMode(Mode mode)
        {

            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string insertCommand = "INSERT INTO Modes([ModeID], [Modename])" +
                    "VALUES(@ModeID, @Name)";
                SqliteCommand cmd = new SqliteCommand(insertCommand, con);
                cmd.Parameters.AddWithValue("@ModeID", mode.ModeID);
                cmd.Parameters.AddWithValue("@Name", mode.Name);

                try
                {
                    con.Open();
                    cmd.ExecuteNonQuery();
                }
                catch (Exception ex)
                {
                    throw new ApplicationException("Could not insert Mode", ex);
                }
            }
        }
        #endregion Insert Mode

        #region Insert File
        public void InsertFile(File file)
        {

            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string insertCommand = "INSERT INTO Files([Filename], [Location], [SkillID])" +
                    "VALUES(@Name, @Location, @SkillID)";
                SqliteCommand cmd = new SqliteCommand(insertCommand, con);
                cmd.Parameters.AddWithValue("@Name", file.Name);
                cmd.Parameters.AddWithValue("@Location", file.Location);
                cmd.Parameters.AddWithValue("@SkillID", file.SkillID);

                try
                {
                    con.Open();
                    cmd.ExecuteNonQuery();
                }
                catch (Exception ex)
                {
                    throw new ApplicationException("Could not insert file", ex);
                }
            }
        }
        #endregion Insert File

        #region Insert TestDifficultKey
        public void InsertTestDifficultKey(TestDifficultKeys DifficultKey)
        {

            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string insertCommand = "INSERT INTO TestDifficultKeys ([TestID], [Keyname]) " +
                    "VALUES(@Testid, @Keyname)";
                SqliteCommand cmd = new SqliteCommand(insertCommand, con);
                cmd.Parameters.AddWithValue("@Testid", DifficultKey.TestID);
                cmd.Parameters.AddWithValue("@Keyname", DifficultKey.Keyname);

                try
                {
                    con.Open();
                    cmd.ExecuteNonQuery();
                }
                catch (Exception ex)
                {
                    throw new ApplicationException("Could not insert difficult key", ex);
                }
            }
        }
        #endregion Insert test difficult key


        #region Insert Practice difficult keys
        public void InsertPracticeDifficultKey(PracticeDifficultKeys DifficultKey)
        {

            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string insertCommand = "INSERT INTO PracticeDifficultKeys ([Username],[SkillID] ,[Keyname]) " +
                    "VALUES(@Username, @SkillID ,@Keyname)";
                SqliteCommand cmd = new SqliteCommand(insertCommand, con);

                cmd.Parameters.AddWithValue("@Username", DifficultKey.Username);
                cmd.Parameters.AddWithValue("@SkillID", DifficultKey.SkillID);
                cmd.Parameters.AddWithValue("@Keyname", DifficultKey.Keyname);

                try
                {
                    con.Open();
                    cmd.ExecuteNonQuery();
                }
                catch (Exception ex)
                {
                    throw new ApplicationException("Could not insert difficult key", ex);
                }
            }
        }
        #endregion Insert test difficult key

        #region Insert User Settings
        public void InsertUserSettings(UserSettings userSettings)
        {

            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string insertCommand = "INSERT INTO Usersettings ([Username], [moName], [moValue]) " +
                    "VALUES(@Username, @moName, @moValue)";

                SqliteCommand cmd = new SqliteCommand(insertCommand, con);
                cmd.Parameters.AddWithValue("@Username", userSettings.Username);
                cmd.Parameters.AddWithValue("@moName", userSettings.MoName);
                cmd.Parameters.AddWithValue("@moValue", userSettings.MoValue);

                try
                {
                    con.Open();
                    cmd.ExecuteNonQuery();
                }
                catch (Exception ex)
                {
                    throw new ApplicationException("Could not insert User", ex);
                }
            }
        }
        #endregion Insert User Settings


        #endregion Insert

        #region Get

        #region GetSkills
        public List<Skill> GetAllSkills()
        {
            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string selectStatement = "SELECT * FROM Skills";
                SqliteCommand cmd = new SqliteCommand(selectStatement, con);
                List<Skill> skillsList = new List<Skill>();
                try
                {
                    con.Open();
                    SqliteDataReader reader = cmd.ExecuteReader();
                    while (reader.Read())
                    {
                        Skill skill = new Skill(Convert.ToString(reader["Skillname"]), Convert.ToString(reader["SkillID"]));
                        skillsList.Add(skill);
                    }
                    reader.Close();
                }
                catch (Exception ex)
                {
                    throw new ApplicationException("could not read skills", ex);
                }
                return skillsList;

            }
        }

        #endregion GetSkills

        #region GetUserSkills
        public List<UserSkill> GetUserSkills(string username)
        {
            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string selectStatement = "SELECT * FROM UserSkills WHERE Username= @Username";
                SqliteCommand cmd = new SqliteCommand(selectStatement, con);
                cmd.Parameters.AddWithValue("@Username", username);
                List<UserSkill> userskillsList = new List<UserSkill>();
                try
                {
                    con.Open();
                    SqliteDataReader reader = cmd.ExecuteReader();
                    while (reader.Read())
                    {
                        UserSkill userSkill = new UserSkill(Convert.ToString(reader["Username"]), Convert.ToString(reader["SkillID"]),
                            Convert.ToString(reader["Speed"]), Convert.ToString(reader["Accuracy"]));

                        userskillsList.Add(userSkill);


                    }
                    reader.Close();
                }
                catch (Exception ex)
                {
                    throw new ApplicationException("could not read user's skills", ex);
                }
                return userskillsList;

            }
        }

        #endregion GetSkills


        #region GetUsers
        public List<User> GetAllUsers()
        {
            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string selectStatement = "SELECT * FROM Users";
                SqliteCommand cmd = new SqliteCommand(selectStatement, con);
                List<User> users = new List<User>();
                try
                {
                    con.Open();
                    SqliteDataReader reader = cmd.ExecuteReader();
                    while (reader.Read())
                    {
                        User user = new User(Convert.ToString(reader["Username"]), Convert.ToString(reader["Password"]));
                        users.Add(user);
                    }
                    reader.Close();
                }
                catch (Exception ex)
                {
                    throw new ApplicationException("could not read users", ex);
                }
                return users;

            }
        }

        #endregion Get Users

        #region GetaUser
        public User GetaUser(string username)
        {
            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string selectStatement = "SELECT * FROM Users WHERE Username= @Username";
                SqliteCommand cmd = new SqliteCommand(selectStatement, con);
                cmd.Parameters.AddWithValue("@Username", username);
                User user = new User();
                try
                {
                    con.Open();
                    SqliteDataReader reader = cmd.ExecuteReader();
                    while (reader.Read())
                    {
                        user = new User(Convert.ToString(reader["Username"]), Convert.ToString(reader["Password"]));

                    }
                    reader.Close();
                }
                catch (Exception ex)
                {
                    throw new ApplicationException("could not read user", ex);
                }
                return user;

            }
        }

        #endregion Get User

        #region Get User's tests
        public List<Test> GetUserTests(string Username)
        {
            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string selectStatement = "SELECT * FROM Tests WHERE Username=@Username";

                SqliteCommand cmd = new SqliteCommand(selectStatement, con);
                cmd.Parameters.AddWithValue("@Username", Username);
                List<Test> tests = new List<Test>();
                try
                {
                    con.Open();
                    SqliteDataReader reader = cmd.ExecuteReader();
                    while (reader.Read())
                    {

                        Test test = new Test(Convert.ToString(reader["TestID"]), Convert.ToString(reader["TotalNumberOfKeyStrokes"]),
                            Convert.ToString(reader["NumberOfIncorrectKeyStrokes"]), Convert.ToString(reader["Duration"]),
                            Convert.ToString(reader["SkillID"]), Convert.ToString(reader["Testdate"]), Convert.ToString(reader["Testtime"]),
                            Convert.ToString(reader["Username"]));

                        tests.Add(test);
                    }
                    reader.Close();
                }
                catch (Exception ex)
                {
                    throw new ApplicationException("could not read user's tests", ex);
                }
                return tests;

            }
        }

        #endregion Get User's Tests

        #region Get Modes
        public List<Mode> GetAllModes()
        {
            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string selectStatement = "SELECT * FROM Modes";
                SqliteCommand cmd = new SqliteCommand(selectStatement, con);
                List<Mode> modes = new List<Mode>();
                try
                {
                    con.Open();
                    SqliteDataReader reader = cmd.ExecuteReader();
                    while (reader.Read())
                    {
                        Mode mode = new Mode(Convert.ToString(reader["ModeID"]), Convert.ToString(reader["Modename"]));
                        modes.Add(mode);
                    }
                    reader.Close();
                }
                catch (Exception ex)
                {
                    throw new ApplicationException("could not read modes", ex);
                }
                return modes;

            }
        }

        #endregion Get Modes

        #region Get Skill Files
        public List<File> GetSkillFiles(string SkillID)
        {
            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string selectStatement = "SELECT * FROM Files WHERE SkillID=@SkillID";

                SqliteCommand cmd = new SqliteCommand(selectStatement, con);
                cmd.Parameters.AddWithValue("@SkillID", SkillID);
                List<File> files = new List<File>();
                try
                {
                    con.Open();
                    SqliteDataReader reader = cmd.ExecuteReader();
                    while (reader.Read())
                    {
                        File file = new File(Convert.ToString(reader["Filename"]),
                            Convert.ToString(reader["Location"]), Convert.ToString(reader["SkillID"]));


                        files.Add(file);
                    }
                    reader.Close();
                }
                catch (Exception ex)
                {
                    throw new ApplicationException("could not read mode's files", ex);
                }
                return files;

            }
        }

        #endregion Get skill files

        #region Get tests
        public List<Test> GetUserTests()
        {
            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string selectStatement = "SELECT * FROM Tests";
                SqliteCommand cmd = new SqliteCommand(selectStatement, con);
                List<Test> tests = new List<Test>();
                try
                {
                    con.Open();
                    SqliteDataReader reader = cmd.ExecuteReader();
                    while (reader.Read())
                    {
                        Test test = new Test(Convert.ToString(reader["TestID"]), Convert.ToString(reader["TotalNumberOfKeyStrokes"]), Convert.ToString(reader["NumberOfIncorrectKeyStrokes"]),
                            Convert.ToString(reader["Duration"]), Convert.ToString(reader["SkillID"]), Convert.ToString(reader["Testdate"]),
                            Convert.ToString(reader["Testtime"]), Convert.ToString(reader["Username"]));


                        tests.Add(test);
                    }
                    reader.Close();
                }
                catch (Exception ex)
                {
                    throw new ApplicationException("could not read tests", ex);
                }
                return tests;

            }
        }

        #endregion Get Tests

        #region Get a control
        public Control GetAControl(string controlname)
        {
            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string selectStatement = "SELECT * FROM ManageOptions WHERE Controlname = @Controlname";
                SqliteCommand cmd = new SqliteCommand(selectStatement, con);
                cmd.Parameters.AddWithValue("@Controlname", controlname);
                Control control = new Control();
                try
                {
                    con.Open();
                    SqliteDataReader reader = cmd.ExecuteReader();
                    while (reader.Read())
                    {

                        control = new Control(Convert.ToString(reader["Controlname"]), Convert.ToString(reader["Controlvalue"]));
                    }
                    reader.Close();
                }
                catch (Exception ex)
                {
                    throw new ApplicationException("could not read controls", ex);
                }
                return control;

            }
        }

        #endregion Get a control

        #region Get a user skill
        public UserSkill GetASkill(string skillid, string username)
        {
            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string selectStatement = "SELECT * FROM UserSkills WHERE  Username = @username";
                SqliteCommand cmd = new SqliteCommand(selectStatement, con);


                cmd.Parameters.AddWithValue("@username", username);
                UserSkill userskill = new UserSkill();
                try

                {
                    con.Open();
                    SqliteDataReader reader = cmd.ExecuteReader();
                    while (reader.Read())
                    {
                        string myid = Convert.ToString(reader["SkillID"]);
                        if ((string)myid == skillid.ToString().ToUpper())
                        {
                            userskill = new UserSkill(Convert.ToString(reader["Username"]), Convert.ToString(reader["SkillID"]),
                                Convert.ToString(reader["Speed"]), Convert.ToString(reader["Accuracy"]));
                            break;
                        }
                    }
                    reader.Close();
                }
                catch (Exception ex)
                {
                    throw new ApplicationException("could not read user skill", ex);
                }
                return userskill;

            }
        }

        #endregion Get a userskill

        #region Get an option
        public ManageOptions GetAnOption(string optionName)
        {
            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string selectStatement = "SELECT * FROM ManageOptions WHERE moName = @Controlname";
                SqliteCommand cmd = new SqliteCommand(selectStatement, con);
                cmd.Parameters.AddWithValue("@Controlname", optionName);
                ManageOptions option = new ManageOptions();
                try
                {
                    con.Open();
                    SqliteDataReader reader = cmd.ExecuteReader();
                    while (reader.Read())
                    {

                        option = new ManageOptions(Convert.ToString(reader["moName"]), Convert.ToString(reader["moValue"]));
                    }
                    reader.Close();
                }
                catch (Exception ex)
                {
                    throw new ApplicationException("could not read controls", ex);
                }
                return option;

            }
        }

        #endregion Get an option

        #region Get controls
        public List<Control> GetControls()
        {
            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string selectStatement = "SELECT * FROM ManageOptions";
                SqliteCommand cmd = new SqliteCommand(selectStatement, con);

                List<Control> controls = new List<Control>();
                try
                {
                    con.Open();
                    SqliteDataReader reader = cmd.ExecuteReader();
                    while (reader.Read())
                    {

                        Control control = new Control(Convert.ToString(reader["Controlname"]), Convert.ToString(reader["Controlvalue"]));
                        controls.Add(control);
                    }
                    reader.Close();
                }
                catch (Exception ex)
                {
                    throw new ApplicationException("could not read controls", ex);
                }
                return controls;

            }
        }

        #endregion Get controls

        #region Get Options
        public List<ManageOptions> GetOptions()
        {
            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string selectStatement = "SELECT * FROM ManageOptions";
                SqliteCommand cmd = new SqliteCommand(selectStatement, con);

                List<ManageOptions> options = new List<ManageOptions>();
                try
                {
                    con.Open();
                    SqliteDataReader reader = cmd.ExecuteReader();
                    while (reader.Read())
                    {

                        ManageOptions controlll = new ManageOptions(Convert.ToString(reader["moName"]), Convert.ToString(reader["moValue"]));
                        options.Add(controlll);
                    }
                    reader.Close();
                }
                catch (Exception ex)
                {
                    throw new ApplicationException("could not read options", ex);
                }
                return options;

            }
        }

        #endregion Get controls

        #region Get Test's difficult keys
        public List<TestDifficultKeys> GetTestsDiffucultkeys(string testID)
        {
            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string selectStatement = "SELECT * FROM TestDifficultKeys WHERE TestID=@TestID";

                SqliteCommand cmd = new SqliteCommand(selectStatement, con);
                cmd.Parameters.AddWithValue("@TestID", testID);
                List<TestDifficultKeys> mydifKeys = new List<TestDifficultKeys>();
                try
                {
                    con.Open();
                    SqliteDataReader reader = cmd.ExecuteReader();
                    while (reader.Read())
                    {

                        TestDifficultKeys dk = new TestDifficultKeys(Convert.ToString(reader["TestID"]), Convert.ToString(reader["Keyname"]));

                        mydifKeys.Add(dk);
                    }
                    reader.Close();
                }
                catch (Exception ex)
                {
                    throw new ApplicationException("could not read test's difficult keys", ex);
                }
                return mydifKeys;

            }
        }

        #endregion Get Get Tests Difficult keys

        #region Get All DifficultKeys
        public List<TestDifficultKeys> GetAllDiffucultkeys()
        {
            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string selectStatement = "SELECT * FROM TestDifficultKeys";

                SqliteCommand cmd = new SqliteCommand(selectStatement, con);
                List<TestDifficultKeys> mydifKeys = new List<TestDifficultKeys>();
                try
                {
                    con.Open();
                    SqliteDataReader reader = cmd.ExecuteReader();
                    while (reader.Read())
                    {

                        TestDifficultKeys dk = new TestDifficultKeys(Convert.ToString(reader["TestID"]), Convert.ToString(reader["Keyname"]));

                        mydifKeys.Add(dk);
                    }
                    reader.Close();
                }
                catch (Exception ex)
                {
                    throw new ApplicationException("could not read  difficult keys", ex);
                }
                return mydifKeys;

            }
        }

        #endregion Get Difficult keys

        #region PracticeDifficultskeys
        public List<PracticeDifficultKeys> GetPracticeDifficultKeys()
        {
            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string selectStatement = "SELECT * FROM PracticeDifficultKeys";
                SqliteCommand cmd = new SqliteCommand(selectStatement, con);
                List<PracticeDifficultKeys> difficultkeys = new List<PracticeDifficultKeys>();
                try
                {
                    con.Open();
                    SqliteDataReader reader = cmd.ExecuteReader();
                    while (reader.Read())
                    {
                        PracticeDifficultKeys dk = new PracticeDifficultKeys(Convert.ToString(reader["Username"]),
                            Convert.ToString(reader["SkillID"]), Convert.ToString(reader["Keyname"]));
                        difficultkeys.Add(dk);
                    }
                    reader.Close();
                }
                catch (Exception ex)
                {
                    throw new ApplicationException("could not read difficult keys", ex);
                }
                return difficultkeys;

            }
        }

        #endregion Get Users

        #region PracticeDifficultskeys
        public List<PracticeDifficultKeys> GetusersPracticeDifficultKeys(string username)
        {
            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string selectStatement = "SELECT * FROM PracticeDifficultKeys WHERE Username = @Username";

                SqliteCommand cmd = new SqliteCommand(selectStatement, con);
                cmd.Parameters.AddWithValue("@Username", username);
                List<PracticeDifficultKeys> difficultkeys = new List<PracticeDifficultKeys>();
                try
                {
                    con.Open();
                    SqliteDataReader reader = cmd.ExecuteReader();
                    while (reader.Read())
                    {
                        PracticeDifficultKeys dk = new PracticeDifficultKeys(Convert.ToString(reader["Username"]),
                            Convert.ToString(reader["SkillID"]), Convert.ToString(reader["Keyname"]));
                        difficultkeys.Add(dk);
                    }
                    reader.Close();
                }
                catch (Exception ex)
                {
                    throw new ApplicationException("could not read difficult keys", ex);
                }
                return difficultkeys;

            }
        }

        #endregion Get Users


        #region Get user settings
        public List<UserSettings> GetUserSettings(string username)
        {
            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string selectStatement = "SELECT * FROM Usersettings WHERE Username = @username";

                SqliteCommand cmd = new SqliteCommand(selectStatement, con);
                cmd.Parameters.AddWithValue("@username", username);

                List<UserSettings> options = new List<UserSettings>();
                try
                {
                    con.Open();
                    SqliteDataReader reader = cmd.ExecuteReader();
                    while (reader.Read())
                    {

                        UserSettings controlll = new UserSettings(Convert.ToString(reader["Username"]), Convert.ToString(reader["moName"]), Convert.ToString(reader["moValue"]));
                        options.Add(controlll);
                    }
                    reader.Close();
                }
                catch (Exception ex)
                {
                    throw new ApplicationException("could not read options", ex);
                }
                return options;

            }
        }

        #endregion Get user settings

        #region Get a user choice
        public UserSettings GetChoice(string username, string moName)
        {
            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string selectStatement = "SELECT * FROM Usersettings WHERE Username = @username " +
                    "AND moName = @moName";


                SqliteCommand cmd = new SqliteCommand(selectStatement, con);
                cmd.Parameters.AddWithValue("@username", username);
                cmd.Parameters.AddWithValue("@moName", moName);

                UserSettings option = new UserSettings();
                try
                {
                    con.Open();
                    SqliteDataReader reader = cmd.ExecuteReader();
                    while (reader.Read())
                    {

                        option = new UserSettings(Convert.ToString(reader["Username"]), Convert.ToString(reader["moName"]), Convert.ToString(reader["moValue"]));
                    }
                    reader.Close();
                }
                catch (Exception ex)
                {
                    throw new ApplicationException("could not read controls", ex);
                }
                return option;

            }
        }

        #endregion Get a user choice



        #endregion Get


        #region Update
        #region Update Control
        public void updateControl(Control control)
        {

            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string command = "UPDATE ManageOptions SET [Controlvalue] = @Controlvalue WHERE [Controlname] = @Controlname";
                SqliteCommand cmd = new SqliteCommand(command, con);
                cmd.Parameters.AddWithValue("@Controlname", control.ControlName);
                cmd.Parameters.AddWithValue("@Controlvalue", control.ControlValue);

                try
                {
                    con.Open();
                    cmd.ExecuteNonQuery();
                }
                catch
                {
                    throw new ApplicationException("Could not update control");
                }
            }
        }
        #endregion Update Control

        #region Update an option
        public void updateOption(ManageOptions option)
        {

            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string command = "UPDATE ManageOptions SET [moValue] = @moValue WHERE [moName] = @moName";
                SqliteCommand cmd = new SqliteCommand(command, con);
                cmd.Parameters.AddWithValue("@moValue", option.MoValue);
                cmd.Parameters.AddWithValue("@moName", option.MoName);

                try
                {
                    con.Open();
                    cmd.ExecuteNonQuery();
                }
                catch (Exception ex)
                {

                    throw new ApplicationException(ex.Message);
                }
            }
        }
        #endregion Update option
        #region Update User skill

        public void updateUserSkill(UserSkill userSkill)
        {

            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string command = "UPDATE UserSkills SET [Speed] = @Speed, [Accuracy] = @Accuracy WHERE " +
                    "[Username] = @Username AND [SkillID] = @SkillID";

                SqliteCommand cmd = new SqliteCommand(command, con);
                cmd.Parameters.AddWithValue("@Speed", userSkill.Speed);
                cmd.Parameters.AddWithValue("@Accuracy", userSkill.Accuracy);
                cmd.Parameters.AddWithValue("@Username", userSkill.UserName);
                cmd.Parameters.AddWithValue("@SkillID", userSkill.SkillID);

                try
                {
                    con.Open();
                    cmd.ExecuteNonQuery();
                }
                catch (Exception ex)
                {

                    throw new ApplicationException(ex.Message);
                }
            }
        }

        #endregion Update user skill


        public void updateUserSettings(UserSettings option)
        {

            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string command = "UPDATE Usersettings SET [moValue] = @moValue WHERE [moName] = @moName AND " +
                    "Username = @Username";

                SqliteCommand cmd = new SqliteCommand(command, con);
                cmd.Parameters.AddWithValue("@moValue", option.MoValue);
                cmd.Parameters.AddWithValue("@moName", option.MoName);
                cmd.Parameters.AddWithValue("@Username", option.Username);

                try
                {
                    con.Open();
                    cmd.ExecuteNonQuery();
                }
                catch (Exception ex)
                {

                    throw new ApplicationException(ex.Message);
                }
            }
        }


        #endregion Update

        #region Delete

        #region Delete Test Difficult key

        public void DeleteTestDifficultKey(TestDifficultKeys mykey)
        {
            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string deleteCommand = "DELETE FROM TestDifficultKeys " +
                    "WHERE [TestID] = @TestID AND [Keyname] = @Keyname";

                SqliteCommand cmd = new SqliteCommand(deleteCommand, con);
                cmd.Parameters.AddWithValue("@TestID", int.Parse(mykey.TestID));
                cmd.Parameters.AddWithValue("@Keyname", mykey.Keyname);

                try
                {
                    con.Open();
                    cmd.ExecuteNonQuery();

                }
                catch (Exception ex)
                {
                    throw new ApplicationException("Could delete key", ex);
                }
            }
        }

        public void DeleteTestDifficultKey(PracticeDifficultKeys mykey)
        {
            using (SqliteConnection con = new SqliteConnection(ConnectionString))
            {
                string deleteCommand = "DELETE FROM PracticeDifficultKeys " +
                    "WHERE Username = @Username AND Keyname = @Keyname";

                SqliteCommand cmd = new SqliteCommand(deleteCommand, con);
                cmd.Parameters.AddWithValue("@Username", mykey.Username);
                cmd.Parameters.AddWithValue("@Keyname", mykey.Keyname);

                try
                {
                    con.Open();
                    cmd.ExecuteNonQuery();

                }
                catch (Exception ex)
                {
                    throw new ApplicationException("Could delete key", ex);
                }
            }
        }

        #endregion Delete test difficult key
        #endregion Delete
    }
}
