import * as SQLite from 'expo-sqlite';

// Use openDatabaseSync instead of openDatabase
const db = SQLite.openDatabaseSync('expenseit.db');
 import * as Print from "expo-print";
 import * as Sharing from "expo-sharing";

/** CATEGORY FUNCTIONS **/

// Initialize the database for categories
export const initializeCategoryDatabase = () => {
  db.execSync(`CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT UNIQUE NOT NULL,
    date TEXT NOT NULL,
    active INTEGER DEFAULT 1
  );`);
};

// Insert a new category into the database
export const insertCategory = (name, date, active = 1) => {
  return new Promise((resolve, reject) => {
    try {
      db.runSync(
        'INSERT INTO categories (name, date, active) VALUES (?, ?, ?);',
        [name, date, active]
      );
      console.log('Category inserted successfully');
      resolve();
    } catch (error) {
      if (error.message.includes('UNIQUE constraint failed')) {
        console.warn('Category already exists!');
        reject(new Error('Category already exists'));
      } else {
        console.error('Error inserting category:', error);
        reject(error);
      }
    }
  });
};

// Fetch all categories from the database (safe version)
export const getCategories = (callback) => {
  try {
    // Ensure the table exists before querying
    db.execSync(`CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT UNIQUE NOT NULL,
      date TEXT NOT NULL,
      active INTEGER DEFAULT 1
    );`);

    // Now safely fetch categories
    const result = db.getAllSync('SELECT * FROM categories;');
    callback(result || []);
  } catch (error) {
    console.error('Error fetching categories:', error);
    callback([]); // Always return an empty list if error happens
  }
};


// // Fetch all categories from the database
// export const getCategories = (callback) => {
//   try {
//     const result = db.getAllSync('SELECT * FROM categories;');
//     callback(result);
//   } catch (error) {
//     console.error('Error fetching categories:', error);
//   }
// };


// Update a category in the database
// export const updateCategory = (id, name, date, active) => {
//   return new Promise((resolve, reject) => {
//     try {
//       db.runSync('UPDATE categories SET name = ?, date = ?, active = ? WHERE id = ?;', [name, date, active, id]);
//       console.log('Category updated successfully');
//       resolve();
//     } catch (error) {
//       console.error('Error updating category:', error);
//       reject(error);
//     }
//   });
// };

export const updateCategory = (id, name, date, active) => {
  return new Promise((resolve, reject) => {
    if (!name || name.trim() === '') {
      const error = new Error("Category name cannot be null or empty.");
      console.error('Validation error:', error);
      reject(error);
      return;
    }

    try {
      db.runSync(
        'UPDATE categories SET name = ?, date = ?, active = ? WHERE id = ?;',
        [name.trim(), date, active, id]
      );
      console.log('Category updated successfully');
      resolve();
    } catch (error) {
      console.error('Error updating category:', error);
      reject(error);
    }
  });
};

 
export const updateCategoryStatus = (id, active) => {
  return new Promise((resolve, reject) => {
    try {
      db.runSync(
        'UPDATE categories SET active = ? WHERE id = ?;',
        [active, id]
      );
      console.log('Category updated successfully');
      resolve();
    } catch (error) {
      console.error('Error updating category:', error);
      reject(error);
    }
  });
};



// Delete a category from the database
export const deleteCategory = (id) => {
  return new Promise((resolve, reject) => {
    try {
      db.runSync('DELETE FROM categories WHERE id = ?;', [id]);
      console.log('Category deleted successfully');
      resolve();
    } catch (error) {
      console.error('Error deleting category:', error);
      reject(error);
    }
  });
};

export const isCategoryUsed = (categoryId) => {
  //First, get the category name d=from the Id
  const categoryRow = db.getFirstSync(
    'SELECT name FROM categories WHERE id = ?',
    [categoryId]
  );
  if (!categoryRow) {
    return false; //not found  cannot be in use
  }
  const categoryName = categoryRow.name;
  const row = db.getFirstSync(
    'SELECT EXISTS(SELECT 1 FROM expenses WHERE category_id = ?) AS used',
    [categoryName]
  );
  return !!row && !!row.used;
};

/** INCOME FUNCTIONS **/

// Initialize the database for incomes
export const initializeIncomeDatabase = () => {
  db.execSync(`CREATE TABLE IF NOT EXISTS incomes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    source TEXT NOT NULL,
    amount REAL NOT NULL,
    date TEXT NOT NULL
  );`);
};

// Insert or update income (no duplicates)
export const insertIncome = (source, amount, date) => {
  return new Promise((resolve, reject) => {
    try {
      //  Check if source already exists
      const existing = db.getFirstSync(
        'SELECT * FROM incomes WHERE source = ?;',
        [source]
      );

      if (existing) {
        //  Update existing record by adding the new amount
        db.runSync(
          'UPDATE incomes SET amount = amount + ?, date = ? WHERE source = ?;',
          [amount, date, source]
        );
        console.log(`Updated existing income for ${source}`);
        resolve({ updated: true });
      } else {
        // insert new row if not exists
        db.runSync(
          'INSERT INTO incomes (source, amount, date) VALUES (?, ?, ?);',
          [source, amount, date]
        );
        console.log('New income inserted');
        resolve({ inserted: true });
      }
    } catch (error) {
      console.error('Error inserting/updating income:', error);
      reject(error);
    }
  });
};


// Fetch all income entries from the database
// export const getIncomes = (callback) => {
//   try {
//     const result = db.getAllSync('SELECT * FROM incomes;');
//     callback(result);
//   } catch (error) {
//     console.error('Error fetching incomes:', error);
//   }
// // };
// export const getIncomes = (callback) => {
//   try {
//     const result = db.getAllSync('SELECT * FROM incomes;');
//     callback(result);
//   } catch (error) {
//     console.error('Error fetching incomes:', error);
//   }
// };
export const getIncomes = (callback) => {
  try {
    // Ensure the table exists before querying
    db.execSync(`CREATE TABLE IF NOT EXISTS incomes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      source TEXT NOT NULL,
      amount REAL NOT NULL,
      date TEXT NOT NULL
    );`);

    // Now safely fetch all incomes
    const result = db.getAllSync('SELECT * FROM incomes;');
    callback(result || []);
  } catch (error) {
    console.error('Error fetching incomes:', error);
    callback([]); // Always return an empty array to avoid UI crash
  }
};


// Update an income entry in the database
export const updateIncome = (id, source, amount, date) => {
  return new Promise((resolve, reject) => {
    try {
      db.runSync('UPDATE incomes SET source = ?, amount = ?, date = ? WHERE id = ?;', [source, amount, date, id]);
      console.log('Income updated successfully');
      resolve();
    } catch (error) {
      console.error('Error updating income:', error);
      reject(error);
    }
  });
};

// Delete an income entry from the database
export const deleteIncome = (id) => {
  return new Promise((resolve, reject) => {
    try {
      db.runSync('DELETE FROM incomes WHERE id = ?;', [id]);
      console.log('Income deleted successfully');
      resolve();
    } catch (error) {
      console.error('Error deleting income:', error);
      reject(error);
    }
  });
};



//intialize the database for profile
export const initializeProfileDatabase = () => {
   db.execSync(`CREATE TABLE IF NOT EXISTS profile (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL,
    firstname TEXT NOT NULL,
    lastname TEXT NOT NULL,
    phonenumber Big int NOT NULL,
    address TEXT NOT NULL

  );`);
};

// Insert a new profile entry into the database
export const insertProfile = (username, firstName, lastName,phonenumber,address) => {
  return new Promise((resolve, reject) => {
    try {
      db.runSync('INSERT INTO profile ( username, firstname, lastname,phonenumber,address) VALUES (?, ?, ?,?,?);', [username, firstName, lastName,phonenumber,address]);
      console.log('profile inserted successfully');
      resolve();
    } catch (error) {
      console.error('Error inserting profile:', error);
      reject(error);
    }
  });
};

// Fetch all profile entries from the database
export const getprofile = (callback) => {
  try {
    const result = db.getAllSync('SELECT * FROM profile;');
    callback(result);
  } catch (error) {
    console.error('Error fetching profile:', error);
  }
};

// Update an income entry in the database
export const updateprofile = (id, username, firstName, lastname,phonenumber,address) => {
  return new Promise((resolve, reject) => {
    try {
      db.runSync('UPDATE profile SET username = ?, firstname = ?, lastname = ? ,phonenumber = ?,address = ? ,WHERE id = ?;', [username, firstName, lastname, phonenumber,address,id]);
      console.log('profile updated successfully');
      resolve();
    } catch (error) {
      console.error('Error updating profile:', error);
      reject(error);
    }
  });
};



/** EXPENSE FUNCTIONS **/

// Initialize the Expenses table
export const initializeExpenseDatabase = () => {
  db.execSync(`CREATE TABLE IF NOT EXISTS expenses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category_id INTEGER NOT NULL,
    kakeibo_type TEXT NOT NULL,
    amount_spent REAL NOT NULL,
    date TEXT NOT NULL,
    spent_to TEXT NOT NULL,
    spent_at TEXT NOT NULL,
    remarks TEXT,
    FOREIGN KEY(category_id) REFERENCES categories(id)
  );`);
};

// Insert a new expense into the database
export const insertExpense = (categoryId, kakeiboType, amountSpent, date, spentTo, spentAt, remarks) => {
  return new Promise((resolve, reject) => {
    try {
      db.runSync('INSERT INTO expenses (category_id, kakeibo_type, amount_spent, date, spent_to, spent_at, remarks) VALUES (?, ?, ?, ?, ?, ?, ?);',
        [categoryId, kakeiboType, amountSpent, date, spentTo, spentAt, remarks]);
      console.log('Expense inserted successfully');
      resolve();
    } catch (error) {
      
      console.error('Error inserting expense:', error);
      reject(error);
    }
  });
};

// Fetch all expenses from the database
// export const getExpenses = (callback) => {
//   try {
//     const result = db.getAllSync('SELECT * FROM expenses;');
//      console.log(result);
//     callback(result);
//   } catch (error) {
//     console.error('Error fetching expenses:', error);
//   }
// };

export const getExpenses = (callback) => {
  try {
    // Ensure the table exists before querying
    db.execSync(`CREATE TABLE IF NOT EXISTS expenses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category_id INTEGER NOT NULL,
      kakeibo_type TEXT NOT NULL,
      amount_spent REAL NOT NULL,
      date TEXT NOT NULL,
      spent_to TEXT NOT NULL,
      spent_at TEXT NOT NULL,
      remarks TEXT,
      FOREIGN KEY(category_id) REFERENCES categories(id)
    );`);

    // Now safely fetch expenses
    const result = db.getAllSync('SELECT * FROM expenses;');
    console.log(result); // optional logging
    callback(result || []);
  } catch (error) {
    console.error('Error fetching expenses:', error);
    callback([]); // fallback ensures UI still works
  }
};
// Update an expense in the database
export const updateExpense = (id, categoryId, kakeiboType, amountSpent, date, spentTo, spentAt, remarks) => {
  return new Promise((resolve, reject) => {
    try {
      db.runSync('UPDATE expenses SET category_id = ?, kakeibo_type = ?, amount_spent = ?, date = ?, spent_to = ?, spent_at = ?, remarks = ? WHERE id = ?;',
        [categoryId, kakeiboType, amountSpent, date, spentTo, spentAt, remarks, id]);
      console.log('Expense updated successfully');
      resolve();
    } catch (error) {
      console.error('Error updating expense:', error);
      reject(error);
    }
  });
};

// Delete an expense from the database
export const deleteExpense = (id) => {
  return new Promise((resolve, reject) => {
    try {
      db.runSync('DELETE FROM expenses WHERE id = ?;', [id]);
      console.log('Expense deleted successfully');
      resolve();
    } catch (error) {
      console.error('Error deleting expense:', error);
      reject(error);
    }
  });
};

/** REPORT GENERATION **/

export const generateExpenseReport = async (selectedOption, fromDate, toDate) => {
  let query = '';
  let params = [];

  if (selectedOption === 'lastMonth') {
    query = `SELECT * FROM expenses WHERE date >= date('now', '-1 month')`;
  } else if (selectedOption === 'last180Days') {
    query = `SELECT * FROM expenses WHERE date >= date('now', '-180 days')`;
  } else if (selectedOption === 'custom') {
    query = `SELECT * FROM expenses WHERE date BETWEEN ? AND ?`;
    params = [fromDate.toISOString().split('T')[0], toDate.toISOString().split('T')[0]];
  }

  try {
    const result = db.getAllSync(query, params);

    // Create simple HTML content for PDF
    let htmlContent = `
      <html>
        <body>
          <h1>Expense Report</h1>
          <p>From: ${fromDate?.toDateString() || "N/A"} To: ${toDate?.toDateString() || "N/A"}</p>
          <table border="1" style="border-collapse: collapse; width: 100%;">
            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Remarks</th>
            </tr>
          ${result.map(r => {
  let formattedDate = r.date; // fallback if unexpected

  if (r.date) {
    const parts = r.date.split("-");
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", 
                        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    if (parts.length === 3) {
      // YYYY-MM-DD
      const [year, month, day] = parts;
      formattedDate = `${day} ${monthNames[parseInt(month) - 1]} ${year}`;
    } else if (parts.length === 2) {
      // YYYY-MM
      const [year, month] = parts;
      formattedDate = `${monthNames[parseInt(month) - 1]} ${year}`;
    } else if (parts.length === 1) {
      // YYYY
      formattedDate = parts[0];
    }
  }
  
  return `
    <tr>
      <td>${formattedDate}</td>
      <td>${r.category_id}</td>
      <td>${r.amount_spent}</td>
      <td>${r.remarks || ""}</td>
    </tr>
  `;
}).join("")}
          </table>
        </body>
      </html>
    `;

    // Generate PDF
    const { uri } = await Print.printToFileAsync({ html: htmlContent });

    // (Optional) Share the PDF
    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(uri);
    }

    return uri; // <-- return PDF file path
  } catch (error) {
    console.error("Error generating report:", error);
    throw error;
  }
};

export const getCurrentMonthExpenses = () => {
  const currentMonth = new Date().toISOString().slice(0, 7); // Format: YYYY-MM

  return new Promise((resolve, reject) => {
    try {
      // Query to get the total amount spent for the current month
      const cumulativeResult = db.getFirstSync(`
        SELECT SUM(amount_spent) as totalAmount 
        FROM expenses 
        WHERE date LIKE ?;
      `, [`${currentMonth}%`]);

      // Query to get the category-wise breakdown for the current month
      const categoryResult = db.getAllSync(`
        SELECT categories.name as category, SUM(expenses.amount_spent) as amountSpent 
        FROM expenses 
        JOIN categories ON expenses.category_id = categories.id 
        WHERE expenses.date LIKE ? 
        GROUP BY categories.name;
      `, [`${currentMonth}%`]);

      resolve({
        cumulativeAmount: cumulativeResult?.totalAmount || 0,
        categoryWiseExpenses: categoryResult || [],
      });
    } catch (error) {
      console.error('Error fetching current month expenses:', error);
      reject(error);
    }
  });
};



// import * as SQLite from 'expo-sqlite';
// import * as Print from "expo-print";
// import * as Sharing from "expo-sharing";

// // Use openDatabaseSync instead of openDatabase
// const db = SQLite.openDatabaseSync('expenseit.db');

// /** CATEGORY FUNCTIONS **/

// // Initialize the database for categories
// export const initializeCategoryDatabase = () => {
//   db.execSync(`CREATE TABLE IF NOT EXISTS categories (
//     id INTEGER PRIMARY KEY AUTOINCREMENT,
//     name TEXT NOT NULL,
//     date TEXT NOT NULL,
//     active INTEGER DEFAULT 1
//   );`);
// };

// // Insert a new category into the database
// export const insertCategory = (name, date, active = 1) => {
//   return new Promise((resolve, reject) => {
//     try {
//       db.runSync('INSERT INTO categories (name, date, active) VALUES (?, ?, ?);', [name, date, active]);
//       console.log('Category inserted successfully');
//       resolve();
//     } catch (error) {
//       console.error('Error inserting category:', error);
//       reject(error);
//     }
//   });
// };

// // Fetch all categories from the database
// export const getCategories = (callback) => {
//   try {
//     const result = db.getAllSync('SELECT * FROM categories;');
//     callback(result);
//   } catch (error) {
//     console.error('Error fetching categories:', error);
//   }
// };

// // Update a category in the database
// // export const updateCategory = (id, name, date, active) => {
// //   return new Promise((resolve, reject) => {
// //     try {
// //       db.runSync('UPDATE categories SET name = ?, date = ?, active = ? WHERE id = ?;', [name, date, active, id]);
// //       console.log('Category updated successfully');
// //       resolve();
// //     } catch (error) {
// //       console.error('Error updating category:', error);
// //       reject(error);
// //     }
// //   });
// // };

// export const updateCategory = (id, name, date, active) => {
//   return new Promise((resolve, reject) => {
//     if (!name || name.trim() === '') {
//       const error = new Error("Category name cannot be null or empty.");
//       console.error('Validation error:', error);
//       reject(error);
//       return;
//     }

//     try {
//       db.runSync(
//         'UPDATE categories SET name = ?, date = ?, active = ? WHERE id = ?;',
//         [name.trim(), date, active, id]
//       );
//       console.log('Category updated successfully');
//       resolve();
//     } catch (error) {
//       console.error('Error updating category:', error);
//       reject(error);
//     }
//   });
// };

 
// export const updateCategoryStatus = (id, active) => {
//   return new Promise((resolve, reject) => {
//     try {
//       db.runSync(
//         'UPDATE categories SET active = ? WHERE id = ?;',
//         [active, id]
//       );
//       console.log('Category updated successfully');
//       resolve();
//     } catch (error) {
//       console.error('Error updating category:', error);
//       reject(error);
//     }
//   });
// };



// // Delete a category from the database
// export const deleteCategory = (id) => {
//   return new Promise((resolve, reject) => {
//     try {
//       db.runSync('DELETE FROM categories WHERE id = ?;', [id]);
//       console.log('Category deleted successfully');
//       resolve();
//     } catch (error) {
//       console.error('Error deleting category:', error);
//       reject(error);
//     }
//   });
// };

// export const isCategoryUsed = (categoryId) => {
//   //First, get the category name d=from the Id
//   const categoryRow = db.getFirstSync(
//     'SELECT name FROM categories WHERE id = ?',
//     [categoryId]
//   );
//   if (!categoryRow) {
//     return false; //not found  cannot be in use
//   }
//   const categoryName = categoryRow.name;
//   const row = db.getFirstSync(
//     'SELECT EXISTS(SELECT 1 FROM expenses WHERE category_id = ?) AS used',
//     [categoryName]
//   );
//   return !!row && !!row.used;
// };

// /** INCOME FUNCTIONS **/

// // Initialize the database for incomes
// export const initializeIncomeDatabase = () => {
//   db.execSync(`CREATE TABLE IF NOT EXISTS incomes (
//     id INTEGER PRIMARY KEY AUTOINCREMENT,
//     source TEXT NOT NULL,
//     amount REAL NOT NULL,
//     date TEXT NOT NULL
//   );`);
// };

// // Insert or update income (no duplicates)
// export const insertIncome = (source, amount, date) => {
//   return new Promise((resolve, reject) => {
//     try {
//       //  Check if source already exists
//       const existing = db.getFirstSync(
//         'SELECT * FROM incomes WHERE source = ?;',
//         [source]
//       );

//       if (existing) {
//         //  Update existing record by adding the new amount
//         db.runSync(
//           'UPDATE incomes SET amount = amount + ?, date = ? WHERE source = ?;',
//           [amount, date, source]
//         );
//         console.log(`Updated existing income for ${source}`);
//         resolve({ updated: true });
//       } else {
//         //  Insert new row if not exists
//         db.runSync(
//           'INSERT INTO incomes (source, amount, date) VALUES (?, ?, ?);',
//           [source, amount, date]
//         );
//         console.log('New income inserted');
//         resolve({ inserted: true });
//       }
//     } catch (error) {
//       console.error('Error inserting/updating income:', error);
//       reject(error);
//     }
//   });
// };



// //intialize the database for profile
// export const initiazeProfileDatabase = () => {
//    db.execSync(`CREATE TABLE IF NOT EXISTS profile (
//     id INTEGER PRIMARY KEY AUTOINCREMENT,
//     username TEXT NOT NULL,
//     firstname TEXT NOT NULL,
//     lastname TEXT NOT NULL,
//     phonenumber Big int NOT NULL,
//     address TEXT NOT NULL

//   );`);
// };

// // Insert a new profile entry into the database
// export const insertProfile = (username, firstName, lastName,phonenumber,address) => {
//   return new Promise((resolve, reject) => {
//     try {
//       db.runSync('INSERT INTO profile ( username, firstname, lastname,phonenumber,address) VALUES (?, ?, ?,?,?);', [username, firstName, lastName,phonenumber,address]);
//       console.log('profile inserted successfully');
//       resolve();
//     } catch (error) {
//       console.error('Error inserting profile:', error);
//       reject(error);
//     }
//   });
// };

// // Fetch all profile entries from the database
// export const getprofile = (callback) => {
//   try {
//     const result = db.getAllSync('SELECT * FROM profile;');
//     callback(result);
//   } catch (error) {
//     console.error('Error fetching profile:', error);
//   }
// };

// // Update an income entry in the database
// export const updateprofile = (id, username, firstName, lastname,phonenumber,address) => {
//   return new Promise((resolve, reject) => {
//     try {
//       db.runSync('UPDATE profile SET username = ?, firstname = ?, lastname = ? ,phonenumber = ?,address = ?,WHERE id = ?;', [username, firstName, lastname, phonenumber,address,id]);
//       console.log('profile updated successfully');
//       resolve();
//     } catch (error) {
//       console.error('Error updating profile:', error);
//       reject(error);
//     }
//   });
// };


// // Fetch all income entries from the database
// export const getIncomes = (callback) => {
//   try {
//     const result = db.getAllSync('SELECT * FROM incomes;');
//     callback(result);
//   } catch (error) {
//     console.error('Error fetching incomes:', error);
//   }
// };

// // Update an income entry in the database
// export const updateIncome = (id, source, amount, date) => {
//   return new Promise((resolve, reject) => {
//     try {
//       db.runSync('UPDATE incomes SET source = ?, amount = ?, date = ? WHERE id = ?;', [source, amount, date, id]);
//       console.log('Income updated successfully');
//       resolve();
//     } catch (error) {
//       console.error('Error updating income:', error);
//       reject(error);
//     }
//   });
// };

// // Delete an income entry from the database
// export const deleteIncome = (id) => {
//   return new Promise((resolve, reject) => {
//     try {
//       db.runSync('DELETE FROM incomes WHERE id = ?;', [id]);
//       console.log('Income deleted successfully');
//       resolve();
//     } catch (error) {
//       console.error('Error deleting income:', error);
//       reject(error);
//     }
//   });
// };

// /** EXPENSE FUNCTIONS **/

// // Initialize the Expenses table
// export const initializeExpenseDatabase = () => {
//   db.execSync(`CREATE TABLE IF NOT EXISTS expenses (
//     id INTEGER PRIMARY KEY AUTOINCREMENT,
//     category_id INTEGER NOT NULL,
//     kakeibo_type TEXT NOT NULL,
//     amount_spent REAL NOT NULL,
//     date TEXT NOT NULL,
//     spent_to TEXT NOT NULL,
//     spent_at TEXT NOT NULL,
//     remarks TEXT,
//     FOREIGN KEY(category_id) REFERENCES categories(id)
//   );`);
// };

// // Insert a new expense into the database
// export const insertExpense = (categoryId, kakeiboType, amountSpent, date, spentTo, spentAt, remarks) => {
//   return new Promise((resolve, reject) => {
//     try {
//       db.runSync('INSERT INTO expenses (category_id, kakeibo_type, amount_spent, date, spent_to, spent_at, remarks) VALUES (?, ?, ?, ?, ?, ?, ?);',
//         [categoryId, kakeiboType, amountSpent, date, spentTo, spentAt, remarks]);
//       console.log('Expense inserted successfully');
//       resolve();
//     } catch (error) {
      
//       console.error('Error inserting expense:', error);
//       reject(error);
//     }
//   });
// };

// // Fetch all expenses from the database
// export const getExpenses = (callback) => {
//   try {
//     const result = db.getAllSync('SELECT * FROM expenses;');
//      console.log(result);
//     callback(result);
//   } catch (error) {
//     console.error('Error fetching expenses:', error);
//   }
// };

// // Update an expense in the database
// export const updateExpense = (id, categoryId, kakeiboType, amountSpent, date, spentTo, spentAt, remarks) => {
//   return new Promise((resolve, reject) => {
//     try {
//       db.runSync('UPDATE expenses SET category_id = ?, kakeibo_type = ?, amount_spent = ?, date = ?, spent_to = ?, spent_at = ?, remarks = ? WHERE id = ?;',
//         [categoryId, kakeiboType, amountSpent, date, spentTo, spentAt, remarks, id]);
//       console.log('Expense updated successfully');
//       resolve();
//     } catch (error) {
//       console.error('Error updating expense:', error);
//       reject(error);
//     }
//   });
// };

// // Delete an expense from the database
// export const deleteExpense = (id) => {
//   return new Promise((resolve, reject) => {
//     try {
//       db.runSync('DELETE FROM expenses WHERE id = ?;', [id]);
//       console.log('Expense deleted successfully');
//       resolve();
//     } catch (error) {
//       console.error('Error deleting expense:', error);
//       reject(error);
//     }
//   });
// };


// export const generateExpenseReport = async (selectedOption, fromDate, toDate) => {
//   let query = '';
//   let params = [];

//   if (selectedOption === 'lastMonth') {
//     query = `SELECT * FROM expenses WHERE date >= date('now', '-1 month')`;
//   } else if (selectedOption === 'last180Days') {
//     query = `SELECT * FROM expenses WHERE date >= date('now', '-180 days')`;
//   } else if (selectedOption === 'custom') {
//     query = `SELECT * FROM expenses WHERE date BETWEEN ? AND ?`;
//     params = [fromDate.toISOString().split('T')[0], toDate.toISOString().split('T')[0]];
//   }

//   try {
//     const result = db.getAllSync(query, params);

//     // Create simple HTML content for PDF
//     let htmlContent = `
//       <html>
//         <body>
//           <h1>Expense Report</h1>
//           <p>From: ${fromDate?.toDateString() || "N/A"} To: ${toDate?.toDateString() || "N/A"}</p>
//           <table border="1" style="border-collapse: collapse; width: 100%;">
//             <tr>
//               <th>Date</th>
//               <th>Category</th>
//               <th>Amount</th>
//               <th>Remarks</th>
//             </tr>
//             ${result.map(r => `
//               <tr>
//                 <td>${r.date}</td>
//                 <td>${r.category_id}</td>
//                 <td>${r.amount_spent}</td>
//                 <td>${r.remarks || ""}</td>
//               </tr>
//             `).join("")}
//           </table>
//         </body>
//       </html>
//     `;

//     // Generate PDF
//     const { uri } = await Print.printToFileAsync({ html: htmlContent });

//     // (Optional) Share the PDF
//     if (await Sharing.isAvailableAsync()) {
//       await Sharing.shareAsync(uri);
//     }

//     return uri; // <-- return PDF file path
//   } catch (error) {
//     console.error("Error generating report:", error);
//     throw error;
//   }
// };

// export const getCurrentMonthExpenses = () => {
//   const currentMonth = new Date().toISOString().slice(0, 7); // Format: YYYY-MM

//   return new Promise((resolve, reject) => {
//     try {
//       // Query to get the total amount spent for the current month
//       const cumulativeResult = db.getFirstSync(`
//         SELECT SUM(amount_spent) as totalAmount 
//         FROM expenses 
//         WHERE date LIKE ?;
//       `, [`${currentMonth}%`]);

//       // Query to get the category-wise breakdown for the current month
//       const categoryResult = db.getAllSync(`
//         SELECT categories.name as category, SUM(expenses.amount_spent) as amountSpent 
//         FROM expenses 
//         JOIN categories ON expenses.category_id = categories.id 
//         WHERE expenses.date LIKE ? 
//         GROUP BY categories.name;
//       `, [`${currentMonth}%`]);

//       resolve({
//         cumulativeAmount: cumulativeResult?.totalAmount || 0,
//         categoryWiseExpenses: categoryResult || [],
//       });
//     } catch (error) {
//       console.error('Error fetching current month expenses:', error);
//       reject(error);
//     }
//   });
// };