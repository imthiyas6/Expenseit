// import React,{ useState, useEffect, useCallback } from 'react';
// import {
//   View,
//   TextInput,
//   StyleSheet,
//   Text,
//   Alert,
//   FlatList,
//   TouchableOpacity,
// } from 'react-native';

// import { useFocusEffect } from 'expo-router';
// import { Picker } from '@react-native-picker/picker';
// import DateTimePicker from '@react-native-community/datetimepicker';
// import { MaterialCommunityIcons, FontAwesome5, Ionicons } from '@expo/vector-icons';
// import { LinearGradient } from 'expo-linear-gradient';
// import { insertExpense, updateExpense, getCategories, getExpenses, deleteExpense } from './db';
// import { FontAwesome } from '@expo/vector-icons';
// import KakeiboDashboard from './KakeiboDashboard';

// export default function Expense() {
//   const [category, setCategory] = useState('');
//   const [kakeiboType, setKakeiboType] = useState('');
//   const [amount, setAmount] = useState('');
//   const [date, setDate] = useState(new Date());
//   const [spent_to, setSpent_to] = useState('');
//   const [spentAt, setSpentAt] = useState('');
//   const [remarks, setRemarks] = useState('');
//   const [showDatePicker, setShowDatePicker] = useState(false);
//   const [editingId, setEditingId] = useState(null);
//   const [categories, setCategories] = useState([]);
//   const [expenses, setExpenses] = useState([]);

//   useFocusEffect(
//     useCallback(() => {
//       fetchCategories();
//       fetchExpenses();
//     }, [])
//   );

//   useEffect(() => {
//     fetchCategories();
//     fetchExpenses();
//   }, []);

// const fetchCategories = () => {
//   getCategories((fetchedCategories) => {
//     if (!fetchedCategories || fetchedCategories.length === 0) {
//       setCategories([]); // No categories in DB
//     } else {
//       // Filter only categories with status === 1 (or active === 1)
//       const activeCategories = fetchedCategories.filter(cat => cat.active === 1);

//       if (activeCategories.length === 0) {
//         setCategories([]); // No active categories
//       } else {
//         setCategories(activeCategories); // Set only active categories
//       }
//     }
//   });
// };

//   const fetchExpenses = () => {
//     getExpenses((fetchedExpenses) => {
//       setExpenses(fetchedExpenses || []);
//     });
//   };

// //   const handleEdit = (expense) => {
// //   setCategory(expense.category_id);             // Assuming you're using setCategory for category
// //   setKakeiboType();  
// //    setSpentAt();
// //    setSpent_to();
// //    setRemarks();
// //   setAmount();   // Convert to string for input
// //   setDate(new Date(expense.date));              // Convert to JS Date object
// //   setEditingId(expense.id);                     // Set current editing ID
// // };
//  const handleEdit = (expense) => {
//   setCategory(expense.category_id);             // Assuming you're using setCategory for category
//   setKakeiboType(expense.kakeibo_type);  
//    setSpentAt(expense.spent_at);
//    setSpent_to(expense.spent_to);
//    setRemarks(expense.remarks);
//   setAmount(expense.amount_spent.toString());   // Convert to string for input
//   setDate(new Date(expense.date));              // Convert to JS Date object
//   setEditingId(expense.id);                     // Set current editing ID
// };

// // const handleDelete = async(id) => {
// //   await deleteExpense(id);
// //   Alert.alert('Are you sure you want to delete')
// //   Alert.alert('Success','Expense deleted sucessfully')
// //   setExpenses(prev => prev.filter(item => item.id !== id));
// //  fetchExpenses();
// // };
// // inside your component  ───────────────────────────────────────────────
// const handleDelete = (id) => {
//   // 1️⃣  Ask for confirmation
//   Alert.alert(
//     'Delete Expense',
//     'Are you sure you want to delete this expense?',
//     [
//       { text: 'Cancel', style: 'cancel' },

//       {
//         text: 'Delete',
//         style: 'destructive',
//         onPress: async () => {
//           try {
//             // 2  Do the real work
//             await deleteExpense(id);

//             // Update list immediately – saves one round‑trip to the DB.
//             // (comment this out if you rely on fetchExpenses below)
//             setExpenses(prev => prev.filter(item => item.id !== id));

//             // 3  FYI to the user
//             Alert.alert('Success', 'Expense deleted successfully');

//             // 4  Sync again with DB in case other fields changed
//             //     (e.g. balances, totals). Safe to keep or remove.
//             fetchExpenses();
//           } catch (err) {
//             console.error(err);
//             Alert.alert('Error', 'Could not delete this expense.');
//           }
//         },
//       },
//     ],
//     { cancelable: true }
//   );
// };



//   const formatDate = (date) => date.toDateString();

//   const handleSave = async () => {
//     if (category && kakeiboType && amount && spent_to && spentAt) {
//       const formattedDate = date.toISOString().split('T')[0];
//       if (editingId !== null) {
//         await updateExpense(editingId, category, kakeiboType, amount, formattedDate, spent_to, spentAt, remarks);
//         Alert.alert('Success', 'Expense updated successfully');
//         setEditingId(null);
//       } else {
//         await insertExpense(category, kakeiboType, amount, formattedDate, spent_to, spentAt, remarks);
//         Alert.alert('Success', 'Expense saved successfully');
//       }
//       resetForm();
//     } else {
//       Alert.alert('Validation Error', 'Please fill in all required fields');
//     }
//   };

//   const resetForm = () => {
//     setCategory('');
//     setKakeiboType('');
//     setAmount('');
//     setDate(new Date());
//     setSpent_to('');
//     setSpentAt('');
//     setRemarks('');
//     fetchExpenses();
//   };

//   const formatAmount = (value) => {
//     if (!value || isNaN(parseFloat(value))) return '0.00';
//     return parseFloat(value).toFixed(2);
//   };

//   const getKakeiboIcon = (type) => {
//     switch (type) {
//       case 'Need': return <FontAwesome5 name="shopping-basket" size={12} color="#2E7D32" />;
//       case 'Wants': return <MaterialCommunityIcons name="shopping" size={12} color="#1565C0" />;
//       case 'Luxury': return <FontAwesome5 name="crown" size={10} color="#6A1B9A" />;
//       case 'Unexpected': return <Ionicons name="flash" size={12} color="#D84315" />;
//       default: return null;
//     }
//   };

//   return (
//     <LinearGradient colors={['#f5f5f5', '#f5f5f5']} style={styles.container}>
//       {/* <FlatList
//         ListHeaderComponent={ */
//           <>
//             <View style={styles.headerContainer}>
//             <Text style={styles.header}>Expense Tracker</Text>
//              </View>
            

//             <View style={styles.panel}>
//               {/* Category */}
//               <Picker selectedValue={category} onValueChange={setCategory}>
//                 <Picker.Item label="Select a Category" value="" />
//                 {categories.map(cat => (
//                   <Picker.Item key={cat.id} label={cat.name} value={cat.name} />
//                 ))}
//               </Picker>

//               {/* Kakeibo */}
//               <Picker selectedValue={kakeiboType} onValueChange={setKakeiboType}>
//                 <Picker.Item label="Select Kakeibo Type" value="" />
//                 <Picker.Item label="Need" value="Need"/>
//                 <Picker.Item label="Wants" value="Wants" />
//                 <Picker.Item label=" Luxury" value=" Luxury" />
//                 <Picker.Item label="Unexpected" value="Unexpected" />
//               </Picker>

//               {/* Inputs */}
//               <TextInput text='Amount'placeholder="Amount" keyboardType="numeric" value={amount} onChangeText={setAmount} style={styles.input} />
//               <TextInput placeholder="Spent To" value={spent_to} onChangeText={setSpent_to} style={styles.input} />
//               <TextInput placeholder="Spent At" value={spentAt} onChangeText={setSpentAt} style={styles.input} />
//               <TextInput placeholder="Remarks" value={remarks} onChangeText={setRemarks} multiline style={styles.input} />

//               <TouchableOpacity onPress={() => setShowDatePicker(true)}>
//                 <Text>{formatDate(date)}</Text>
//               </TouchableOpacity>

//               {showDatePicker && (
//                 <DateTimePicker
//                   value={date}
//                   mode="date"
//                   display="default"
//                   onChange={(event, selectedDate) => {
//                     setShowDatePicker(false);
//                     if (selectedDate) setDate(selectedDate);
//                   }}
//                 />
//               )}

//               <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
//                 <Text style={styles.saveButtonText}>{editingId !== null ? 'Update Expense' : 'Save Expense'}</Text>
//               </TouchableOpacity>

//               {/* <Text style={styles.listHeaderTitle}>Recent Expenses</Text> */}
//             </View>
//           </>
//         }
//         <View style={styles.listHeader}>
//           <TextInput style={[styles.headerText,{flex:1,}]}>Category</TextInput>
//            <TextInput style={[styles.headerText,{textAlign:'left',flex:0.5,}]}>Type</TextInput>
//            <TextInput style={[styles.headerText,{textAlign:'right',flex:0.9,}]}>Amount</TextInput>
//             <TextInput style={[styles.headerText,{flex:1,textAlign:'right',}]}>Actions</TextInput>
//           </View>
//         <FlatList
//         data={expenses}
//         keyExtractor={item => item.id.toString()}
//         renderItem={({ item }) => (
//           <View style={styles.item}>
//             <TextInput style={styles.itemText} >{item.category_id}</TextInput>
//             <TextInput style={styles.itemText}>{item.kakeibo_type}</TextInput>
//             <TextInput style={styles.itemText}>${formatAmount(item.amount_spent)}</TextInput>
            

//             <View style={styles.buttonRow}>
//             <TouchableOpacity onPress={() => handleEdit(item)}style={{marginright:16}}>
//                   <FontAwesome name="edit" size={22} color="#F39C12" />
//                 </TouchableOpacity>
              
//                 <TouchableOpacity onPress={() => handleDelete(item.id)} style={{ margintop: 16 }}>
//                   <FontAwesome name="trash" size={22} color="#C0392B" />
//                 </TouchableOpacity>
//                 </View>
//           </View>
//         )}
//          ListEmptyComponent={
//           <View style={styles.emptyContainer}><Text>No expenses yet</Text>
//           </View>}
//         />
        
       
     
//           </LinearGradient>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     paddingHorizontal: 10,
//     paddingTop: -19,
//     backgroundColor: '#f5f5f5',
//   },

//   headerContainer: {
//     marginBottom:2,//10
//     alignItems: 'center',
//   },
//   header:{
//     fontSize:16,
//     alignItems:'center',
//     fontWeight:'700',
    
//   },
//   headerText: {
//     fontSize: 14,
//     fontWeight: 'bold',
//     color: '#fff',//'#1a237e',
//   },

//   panel: {
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     padding: 16,
//     marginBottom: 24,
//     elevation: 3, // Android shadow
//     shadowColor: '#000', // iOS shadow
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//   },

//   input: {
//     borderWidth: 1,
//     borderColor: '#ddd',
//     borderRadius: 8,
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//     fontSize: 16,
//     marginBottom: 12,
//     backgroundColor: '#fefefe',
//   },

//   saveButton: {
//     backgroundColor: '#1976d2',
//     borderRadius: 8,
//     paddingVertical: 14,
//     alignItems: 'center',
//     marginTop: 10,
//     marginBottom: 8,
//   },
//   buttonRow:{flexDirection:'row',
//     marginTop:6,
//   },
//   saveButtonText: {
//     color: '#fff',
//     fontWeight: 'bold',
//     fontSize: 16,
//   },

//   item: {
//     backgroundColor: '#fff',
//     borderRadius: 10,
//     padding: 10,
//     marginBottom: 10,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     elevation: 2,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.08,
//     shadowRadius: 2,
//    // flexWrap:'wrap',
    
//   },
//   listHeader:{
//      flexDirection: 'row',
//      alignItems:'center',
//     backgroundColor:'#1976d2',//'#e5e7eb',
//     padding: 10,
//     borderRadius: 10,
//     marginBottom: 6,
//     flexWrap:'wrap'
//   },

//   itemText: {
//     fontSize: 13,
//     flex: 1,
//      color: '#424242',
//        flexWrap:'wrap',
//        marginBottom:4,
//   },

//   iconButton: {
//     marginHorizontal:12,
//   },
 

//   emptyText: {
//     textAlign: 'center',
//     color: '#999',
//     marginTop: 20,
//   },

//   // categoryinput: {
//   //   backgroundColor: '#fff',
//   //   marginBottom: 12,
//   //   borderRadius: 8,
//   //   borderWidth: 1,
//   //   borderColor: '#ccc',
//   // },
// });






// // New which build-------------------------------// import React, { useState } from 'react';
// // import { View, Text,TextInput, ScrollView, TouchableOpacity,Button, Modal,FlatList, StyleSheet } from 'react-native';
// // import { Plus, TrendingUp, Calendar, Filter } from 'lucide-react-native';

// // // Mock data
// // const initialExpenses = [
// //   { id: '1', title: 'Grocery Shopping', amount: 250, category: 'Food', date: 'Sep 7', icon: '🛒' },
// //   { id: '2', title: 'Uber Ride', amount: 40, category: 'Transport', date: 'Sep 7', icon: '🚕' },
// //   { id: '3', title: 'Monthly Rent', amount: 10000, category: 'Housing', date: 'Sep 1', icon: '🏠' },
// //   { id: '4', title: 'Concert Tickets', amount: 600, category: 'Entertainment', date: 'Aug 30', icon: '🎉' },
// //   { id: '5', title: 'Coffee Shop', amount: 85, category: 'Food', date: 'Aug 28', icon: '☕' },
// //   { id: '6', title: 'Gas Refill', amount: 350, category: 'Transport', date: 'Aug 25', icon: '⛽' },
// //   { id: '7', title: 'Netflix Subscription', amount: 150, category: 'Entertainment', date: 'Aug 20', icon: '📺' },
// //   { id: '8', title: 'Electricity Bill', amount: 1200, category: 'Utilities', date: 'Aug 15', icon: '💡' },
// //   { id: '9', title: 'Diesel', amount: 3000, category: 'petrol', date: 'Aug 10', icon: '⛽' },
// // ];

// // const categories = [
// //   { id: '1', name: 'Food', icon: '🛒', color: '#FF9500' },
// //   { id: '2', name: 'Transport', icon: '🚕', color: '#007AFF' },
// //   { id: '3', name: 'Housing', icon: '🏠', color: '#AF52DE' },
// //   { id: '4', name: 'Entertainment', icon: '🎉', color: '#FF2D55' },
// //   { id: '5', name: 'Utilities', icon: '💡', color: '#34C759' },
// //   { id: '6', name: 'Shopping', icon: '🛍️', color: '#FF3B30' },
// //   { id: '7', name: 'Health', icon: '🏥', color: '#5856D6' },
// //   { id: '8', name: 'Other', icon: '📦', color: '#8E8E93' },
// //   {id:'10',name: 'petrol', icon :'⛽', color:'#FF9500' },

// // ];

// // export default function ExpenseScreen() {
// //   const [expenses, setExpenses] = useState(initialExpenses);
// //   const [isModalVisible, setIsModalVisible] = useState(false);
// //    const [title, setTitle] = useState('');
// //   const [amount, setAmount] = useState('');
// //   const [category, setCategory] = useState('');
// //   const [newExpense, setNewExpense] = useState({
// //     title: '',
// //     amount: '',
// //     category: 'Food',
// //     date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
// //   });
// //   const [selectedCategory, setSelectedCategory] = useState(null);

// //   const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);

// //   const handleAddExpense = () => {
// //     if (!newExpense.title || !newExpense.amount) return;

// //     const category = categories.find(c => c.name === newExpense.category);
// //     const icon = category ? category.icon : '📦';

// //     const expense = {
// //       id: (expenses.length + 1).toString(),
// //       title: newExpense.title,
// //       amount: parseFloat(newExpense.amount),
// //       category: newExpense.category,
// //       date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
// //       icon,
// //     };

// //     const handleAddExpense = () => {
// //       if(!title || !amount || !category){
// //         alert('Please fill all fields');
// //         return;
// //       }

// //         ///process expense addition
// //         console.log({title,amount,category})
// //         //clear fields
// //         setTitle('');
// //         setAmount('');
// //         setCategory('');
// //         setIsModalVisible(false);
// //       }
// //     setExpenses([expense, ...expenses]);
// //     setIsModalVisible(false);
// //     setNewExpense({
// //       title: '',
// //       amount: '',
// //       category: '',
// //       date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
// //     });
// //   };

// //   const filteredExpenses = selectedCategory
// //     ? expenses.filter(expense => expense.category === selectedCategory)
// //     : expenses;

// //   const renderExpenseItem = ({ item }) => (
// //     <View style={styles.expenseItem}>
// //       <View style={styles.expenseIcon}>
// //         <Text style={{ fontSize: 22 }}>{item.icon}</Text>
// //       </View>
// //       <View style={{ flex: 1 }}>
// //         <Text style={styles.expenseTitle}>{item.title}</Text>
// //         <Text style={styles.expenseCategory}>{item.category}</Text>
// //       </View>
// //       <View style={{ alignItems: 'flex-end' }}>
// //         <Text style={styles.expenseAmount}>₹{item.amount.toLocaleString()}</Text>
// //         <Text style={styles.expenseDate}>{item.date}</Text>
// //       </View>
// //     </View>
// //   );

// //   const renderCategoryItem = ({ item }) => {
// //     const isSelected = selectedCategory === item.name;
// //     return (
// //       <TouchableOpacity
// //         style={[
// //           styles.categoryItem,
// //           isSelected && styles.categoryItemSelected,
// //         ]}
// //         onPress={() => setSelectedCategory(isSelected ? null : item.name)}
// //       >
// //         <Text style={{ fontSize: 18, marginRight: 8 }}>{item.icon}</Text>
// //         <Text style={[styles.categoryItemText, isSelected && styles.categoryItemTextSelected]}>
// //           {item.name}
// //         </Text>
// //       </TouchableOpacity>
// //     );
// //   };

// //   return (
// //     <View style={styles.container}>
// //       {/* Header */}
// //       <View style={styles.header}>
// //         <View style={styles.headerRow}>
// //           <Text style={styles.headerTitle}>Expenses</Text>
// //           <TouchableOpacity style={styles.filterButton}>
// //             <Filter size={20} color="#4A90E2" />
// //           </TouchableOpacity>
// //         </View>

// //         {/* Summary Card */}
// //         <View style={styles.summaryCard}>
// //           <Text style={styles.summaryTitle}>Total Expenses</Text>
// //           <Text style={styles.summaryAmount}>₹{totalExpenses.toLocaleString()}</Text>
// //           <View style={styles.summaryTrend}>
// //             <TrendingUp size={16} color="#fff" />
// //             <Text style={styles.summaryTrendText}>+12% from last month</Text>
// //           </View>
// //         </View>

// //         {/* Categories */}
// //         <View style={styles.categoryContainer}>
// //           <Text style={styles.categoryTitle}>Categories</Text>
// //           <FlatList
// //             data={categories}
// //             renderItem={renderCategoryItem}
// //             keyExtractor={item => item.id}
// //             horizontal
// //             showsHorizontalScrollIndicator={false}
// //             contentContainerStyle={{ paddingHorizontal: 4 }}
// //           />
// //         </View>
// //       </View>

// //       {/* Expenses List */}
// //       <FlatList
// //         data={filteredExpenses}
// //         renderItem={renderExpenseItem}
// //         keyExtractor={item => item.id}
// //         showsVerticalScrollIndicator={false}
// //         contentContainerStyle={{ padding: 16, paddingBottom: 120 }}
// //       />

// //       {/* Add Expense Button */}
// //       <View style={styles.container}>
// //       <Button title="Add Expense" onPress={() => setIsModalVisible(true)} />

// //       <Modal
// //         animationType="slide"
// //         transparent={true}
// //         visible={isModalVisible}
// //         onRequestClose={() => setIsModalVisible(false)}
// //       >
// //         <View style={styles.modalBackground}>
// //           <View style={styles.modalContainer}>
// //             <Text style={styles.modalTitle}>Add Expense</Text>

// //             <TextInput
// //               placeholder="Title"
// //               value={title}
// //               onChangeText={setTitle}
// //               style={styles.input}
// //             />
// //             <TextInput
// //               placeholder="Amount"
// //               value={amount}
// //               onChangeText={setAmount}
// //               keyboardType="numeric"
// //               style={styles.input}
// //             />
// //             <TextInput
// //               placeholder="Category"
// //               value={category}
// //               onChangeText={setCategory}
// //               style={styles.input}
// //             />

// //             <Button title="Submit" onPress={handleAddExpense} />
            
    
// //           </View>
// //         </View>
// //       </Modal>
// //         {/* Add Expense Button */}
// //       <TouchableOpacity
// //         style={styles.addButton}
// //         onPress={() => setIsModalVisible(true)}
// //       >
// //         <Plus size={28} color="#fff" />
// //       </TouchableOpacity>
// //     </View>
// //     </View>
// //   );
// // }

// // // Styles for the screen
// // const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //     backgroundColor: '#F9FAFB', // light gray background
// //   },
// //   header: {
// //     backgroundColor: '#fff',
// //     paddingTop: 48,
// //     paddingBottom: 24,
// //     paddingHorizontal: 16,
// //     shadowColor: '#000',
// //     shadowOpacity: 0.05,
// //     shadowOffset: { width: 0, height: 2 },
// //     shadowRadius: 4,
// //     elevation: 2,
// //   },
// //   headerRow: {
// //     flexDirection: 'row',
// //     justifyContent: 'space-between',
// //     alignItems: 'center',
// //     marginBottom: 24,
// //   },
// //   headerTitle: {
// //     fontSize: 24,
// //     fontWeight: '700',
// //     color: '#111827',
// //   },
// //   filterButton: {
// //     width: 40,
// //     height: 40,
// //     borderRadius: 20,
// //     backgroundColor: '#F3F4F6',
// //     alignItems: 'center',
// //     justifyContent: 'center',
// //   },
// //   summaryCard: {
// //     backgroundColor: '#2563EB', // blue
// //     borderRadius: 20,
// //     padding: 20,
// //     marginBottom: 24,
// //   },
// //   summaryTitle: {
// //     color: '#fff',
// //     fontSize: 16,
// //     fontWeight: '500',
// //   },
// //   summaryAmount: {
// //     color: '#fff',
// //     fontSize: 28,
// //     fontWeight: '700',
// //     marginTop: 4,
// //   },
// //   summaryTrend: {
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     marginTop: 8,
// //   },
// //   summaryTrendText: {
// //     color: '#fff',
// //     fontSize: 13,
// //     marginLeft: 4,
// //   },
// //   categoryContainer: {
// //     marginBottom: 16,
// //   },
// //   categoryTitle: {
// //     color: '#374151',
// //     fontWeight: '600',
// //     marginBottom: 12,
// //   },
// //   categoryItem: {
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     paddingVertical: 10,
// //     paddingHorizontal: 16,
// //     borderRadius: 999,
// //     marginRight: 8,
// //     backgroundColor: '#F3F4F6',
// //   },
// //   categoryItemSelected: {
// //     backgroundColor: '#DBEAFE', // light blue
// //   },
// //   categoryItemText: {
// //     fontWeight: '500',
// //     color: '#374151',
// //   },
// //   categoryItemTextSelected: {
// //     color: '#2563EB', // blue
// //   },
// //   expenseItem: {
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     backgroundColor: '#fff',
// //     padding: 16,
// //     borderRadius: 12,
// //     marginBottom: 12,
// //     shadowColor: '#000',
// //     shadowOpacity: 0.04,
// //     shadowOffset: { width: 0, height: 1 },
// //     shadowRadius: 2,
// //     elevation: 1,
// //   },
// //   expenseIcon: {
// //     width: 48,
// //     height: 48,
// //     borderRadius: 24,
// //     backgroundColor: '#EFF6FF',
// //     alignItems: 'center',
// //     justifyContent: 'center',
// //     marginRight: 16,
// //   },
// //   expenseTitle: {
// //     fontWeight: '500',
// //     color: '#111827',
// //   },
// //   expenseCategory: {
// //     color: '#6B7280',
// //     fontSize: 13,
// //   },
// //   expenseAmount: {
// //     fontWeight: '700',
// //     color: '#111827',
// //   },
// //   expenseDate: {
// //     color: '#6B7280',
// //     fontSize: 13,
// //   },
// //   addButton: {
// //     position: 'absolute',
// //     bottom: 32,
// //     right: 24,
// //     width: 64,
// //     height: 64,
// //     borderRadius: 32,
// //     backgroundColor: '#2563EB',
// //     alignItems: 'center',
// //     justifyContent: 'center',
// //     elevation: 5,
// //   },
// // });
