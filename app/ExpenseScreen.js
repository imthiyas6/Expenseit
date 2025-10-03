// import React, { useState, useEffect, useCallback } from 'react';
// import {
//   View,
//   TextInput,
//   StyleSheet,
//   Text,
//   Alert,
//   FlatList,
//   TouchableOpacity,
//   Modal,
// } from 'react-native';
// import { useFocusEffect } from 'expo-router';
// import { Picker } from '@react-native-picker/picker';
// import DateTimePicker from '@react-native-community/datetimepicker';
// import { MaterialCommunityIcons, FontAwesome5, Ionicons, FontAwesome } from '@expo/vector-icons';
// import { LinearGradient } from 'expo-linear-gradient';

// import {
//   insertExpense,
//   updateExpense,
//   getCategories,
//   getExpenses,
//   deleteExpense,
// } from './db';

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
//   const [modalVisible, setModalVisible] = useState(false);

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

//   const fetchCategories = () => {
//     getCategories((fetchedCategories) => {
//       if (!fetchedCategories || fetchedCategories.length === 0) {
//         setCategories([]);
//       } else {
//         const activeCategories = fetchedCategories.filter(cat => cat.active === 1);
//         setCategories(activeCategories.length ? activeCategories : []);
//       }
//     });
//   };

//   const fetchExpenses = () => {
//     getExpenses((fetchedExpenses) => {
//       setExpenses(fetchedExpenses || []);
//     });
//   };

//   const handleEdit = (expense) => {
//     setCategory(expense.category_id);
//     setKakeiboType(expense.kakeibo_type);
//     setSpentAt(expense.spent_at);
//     setSpent_to(expense.spent_to);
//     setRemarks(expense.remarks);
//     setAmount(expense.amount_spent.toString());
//     setDate(new Date(expense.date));
//     setEditingId(expense.id);
//     setModalVisible(true);
//   };

//   const handleDelete = (id) => {
//     Alert.alert(
//       'Delete Expense',
//       'Are you sure you want to delete this expense?',
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Delete',
//           style: 'destructive',
//           onPress: async () => {
//             try {
//               await deleteExpense(id);
//               setExpenses(prev => prev.filter(item => item.id !== id));
//               Alert.alert('Success', 'Expense deleted successfully');
//               fetchExpenses();
//             } catch (err) {
//               console.error(err);
//               Alert.alert('Error', 'Could not delete this expense.');
//             }
//           },
//         },
//       ],
//       { cancelable: true }
//     );
//   };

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
//       setModalVisible(false);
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

//   const renderExpenseItem = ({ item }) => (
//     <View style={styles.expenseItem}>
//       <View>
//         <Text style={styles.expenseText}>{item.category_id} - ₹{item.amount_spent}</Text>
//         <Text style={styles.expenseSub}>{item.spent_to} at {item.spent_at}</Text>
//         <Text style={styles.expenseSub}>{item.date}</Text>
//       </View>
//       <View style={styles.actions}>
//         <TouchableOpacity onPress={() => handleEdit(item)}>
//           <FontAwesome name="edit" size={20} color="#1565C0" />
//         </TouchableOpacity>
//         <TouchableOpacity onPress={() => handleDelete(item.id)}>
//           <FontAwesome name="trash" size={20} color="red" />
//         </TouchableOpacity>
//       </View>
//     </View>
//   );

//   return (
//     <LinearGradient colors={['#f5f5f5', '#f5f5f5']} style={styles.container}>
//       <Text style={styles.header}>Expense Tracker</Text>

//       {/* EXPENSE LIST */}
//       <FlatList
//         data={expenses}
//         keyExtractor={item => item.id.toString()}
//         renderItem={renderExpenseItem}
//         contentContainerStyle={styles.listContainer}
//       />

//       {/* FLOATING ADD BUTTON */}
//       <TouchableOpacity style={styles.fab} onPress={() => setModalVisible(true)}>
//         <Text style={styles.fabIcon}>+</Text>
//       </TouchableOpacity>

//       {/* MODAL FORM */}
//       <Modal visible={modalVisible} animationType="slide" transparent={true}>
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContainer}>
//             <Text style={styles.modalTitle}>{editingId ? 'Edit Expense' : 'Add Expense'}</Text>

//             <Picker selectedValue={category} onValueChange={setCategory}>
//               <Picker.Item label="Select a Category" value="" />
//               {categories.map(cat => (
//                 <Picker.Item key={cat.id} label={cat.name} value={cat.name} />
//               ))}
//             </Picker>

//             <Picker selectedValue={kakeiboType} onValueChange={setKakeiboType}>
//               <Picker.Item label="Select Kakeibo Type" value="" />
//               <Picker.Item label="Need" value="Need" />
//               <Picker.Item label="Wants" value="Wants" />
//               <Picker.Item label="Luxury" value="Luxury" />
//               <Picker.Item label="Unexpected" value="Unexpected" />
//             </Picker>

//             <TextInput placeholder="Amount" keyboardType="numeric" value={amount} onChangeText={setAmount} style={styles.input} />
//             <TextInput placeholder="Spent To" value={spent_to} onChangeText={setSpent_to} style={styles.input} />
//             <TextInput placeholder="Spent At" value={spentAt} onChangeText={setSpentAt} style={styles.input} />
//             <TextInput placeholder="Remarks" value={remarks} onChangeText={setRemarks} style={styles.input} />

//             <TouchableOpacity onPress={() => setShowDatePicker(true)}>
//               <Text>{formatDate(date)}</Text>
//             </TouchableOpacity>

//             {showDatePicker && (
//               <DateTimePicker
//                 value={date}
//                 mode="date"
//                 display="default"
//                 onChange={(event, selectedDate) => {
//                   setShowDatePicker(false);
//                   if (selectedDate) setDate(selectedDate);
//                 }}
//               />
//             )}

//             <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
//               <Text style={styles.saveButtonText}>{editingId ? 'Update' : 'Save'}</Text>
//             </TouchableOpacity>

//             <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.cancelButton}>
//               <Text style={styles.cancelButtonText}>Close</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>
//     </LinearGradient>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 15 },
//   header: { fontSize: 22, fontWeight: 'bold', color: '#333', textAlign: 'center', marginBottom: 10 },
//   listContainer: { paddingBottom: 100 },
//   expenseItem: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     backgroundColor: '#fff',
//     padding: 12,
//     borderRadius: 8,
//     marginBottom: 10,
//     elevation: 1,
//   },
//   expenseText: { fontSize: 16, fontWeight: '600' },
//   expenseSub: { fontSize: 12, color: '#666' },
//   actions: { flexDirection: 'row', gap: 10, alignItems: 'center' },

//   // Floating Button
//   fab: {
//     position: 'absolute',
//     bottom: 25,
//     right: 25,
//     backgroundColor: '#1565C0',
//     width: 60,
//     height: 60,
//     borderRadius: 30,
//     alignItems: 'center',
//     justifyContent: 'center',
//     elevation: 5,
//   },
//   fabIcon: { color: '#fff', fontSize: 28 },

//   // Modal
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.4)',
//     justifyContent: 'center',
//     padding: 20,
//   },
//   modalContainer: {
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     padding: 20,
//   },
//   modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },

//   input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 8, marginBottom: 10 },

//   saveButton: { backgroundColor: '#1565C0', padding: 12, borderRadius: 6, alignItems: 'center', marginTop: 10 },
//   saveButtonText: { color: '#fff', fontWeight: 'bold' },

//   cancelButton: { marginTop: 10, alignItems: 'center' },
//   cancelButtonText: { color: '#1565C0', fontWeight: '600' },
// });

// import React, { useState, useEffect, useCallback, useMemo } from 'react';
// import {
//   View,
//   TextInput,
//   StyleSheet,
//   Text,
//   Alert,
//   FlatList,
//   TouchableOpacity,
//   Modal,
// } from 'react-native';
// import { useFocusEffect } from 'expo-router';
// import { Picker } from '@react-native-picker/picker';
// import DateTimePicker from '@react-native-community/datetimepicker';
// import { FontAwesome } from '@expo/vector-icons';
// import { LinearGradient } from 'expo-linear-gradient';

// import {
//   insertExpense,
//   updateExpense,
//   getCategories,
//   getExpenses,
//   deleteExpense,
// } from './db';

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
//   const [modalVisible, setModalVisible] = useState(false);

//   // 🔍 Filters
//   const [filterKakeibo, setFilterKakeibo] = useState('');
//   const [filterCategory, setFilterCategory] = useState('');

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

//   const fetchCategories = () => {
//     getCategories((fetchedCategories) => {
//       if (!fetchedCategories || fetchedCategories.length === 0) {
//         setCategories([]);
//       } else {
//         const activeCategories = fetchedCategories.filter(cat => cat.active === 1);
//         setCategories(activeCategories.length ? activeCategories : []);
//       }
//     });
//   };

//   const fetchExpenses = () => {
//     getExpenses((fetchedExpenses) => {
//       setExpenses(fetchedExpenses || []);
//     });
//   };

//   const handleEdit = (expense) => {
//     setCategory(expense.category_id);
//     setKakeiboType(expense.kakeibo_type);
//     setSpentAt(expense.spent_at);
//     setSpent_to(expense.spent_to);
//     setRemarks(expense.remarks);
//     setAmount(expense.amount_spent.toString());
//     setDate(new Date(expense.date));
//     setEditingId(expense.id);
//     setModalVisible(true);
//   };

//   const handleDelete = (id) => {
//     Alert.alert(
//       'Delete Expense',
//       'Are you sure you want to delete this expense?',
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Delete',
//           style: 'destructive',
//           onPress: async () => {
//             try {
//               await deleteExpense(id);
//               setExpenses(prev => prev.filter(item => item.id !== id));
//               Alert.alert('Success', 'Expense deleted successfully');
//               fetchExpenses();
//             } catch (err) {
//               console.error(err);
//               Alert.alert('Error', 'Could not delete this expense.');
//             }
//           },
//         },
//       ],
//       { cancelable: true }
//     );
//   };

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
//       setModalVisible(false);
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

//   // 💰 Total Expense calculation
//   const totalExpense = useMemo(
//     () => expenses.reduce((sum, e) => sum + Number(e.amount_spent), 0),
//     [expenses]
//   );

//   // 🧮 Filtered list
//   const filteredExpenses = useMemo(() => {
//     return expenses.filter(e => {
//       const matchType = filterKakeibo ? e.kakeibo_type === filterKakeibo : true;
//       const matchCat = filterCategory ? e.category_id === filterCategory : true;
//       return matchType && matchCat;
//     });
//   }, [expenses, filterKakeibo, filterCategory]);

//   const renderExpenseItem = ({ item }) => (
//     <View style={styles.expenseItem}>
//       <View>
//         <Text style={styles.expenseText}>{item.category_id} - ₹{item.amount_spent}</Text>
//         <Text style={styles.expenseSub}>{item.spent_to} at {item.spent_at}</Text>
//         <Text style={styles.expenseSub}>{item.date}</Text>
//       </View>
//       <View style={styles.actions}>
//         <TouchableOpacity onPress={() => handleEdit(item)}>
//           <FontAwesome name="edit" size={20} color="#1565C0" />
//         </TouchableOpacity>
//         <TouchableOpacity onPress={() => handleDelete(item.id)}>
//           <FontAwesome name="trash" size={20} color="red" />
//         </TouchableOpacity>
//       </View>
//     </View>
//   );

//   const formatDate = (date) => date.toDateString();

//   return (
//     <LinearGradient colors={['#f5f5f5', '#f5f5f5']} style={styles.container}>
//       <Text style={styles.header}>Expense Tracker</Text>

//       {/* 💳 TOTAL CARD */}
//       <View style={styles.totalCard}>
//         <Text style={styles.totalTitle}>Total Expense</Text>
//         <Text style={styles.totalAmount}>₹{totalExpense}</Text>
//       </View>

//       {/* 🔍 FILTERS */}
//       <View style={styles.filterContainer}>
//         <Picker
//           selectedValue={filterKakeibo}
//           onValueChange={setFilterKakeibo}
//           style={styles.filterPicker}
//         >
//           <Picker.Item label="All Types" value="" />
//           <Picker.Item label="Need" value="Need" />
//           <Picker.Item label="Wants" value="Wants" />
//           <Picker.Item label="Luxury" value="Luxury" />
//           <Picker.Item label="Unexpected" value="Unexpected" />
//         </Picker>

//         <Picker
//           selectedValue={filterCategory}
//           onValueChange={setFilterCategory}
//           style={styles.filterPicker}
//         >
//           <Picker.Item label="All Categories" value="" />
//           {categories.map(cat => (
//             <Picker.Item key={cat.id} label={cat.name} value={cat.name} />
//           ))}
//         </Picker>
//       </View>

//       {/* EXPENSE LIST */}
//       <FlatList
//         data={filteredExpenses}
//         keyExtractor={item => item.id.toString()}
//         renderItem={renderExpenseItem}
//         contentContainerStyle={styles.listContainer}
//       />

//       {/* FLOATING ADD BUTTON */}
//       <TouchableOpacity style={styles.fab} onPress={() => setModalVisible(true)}>
//         <Text style={styles.fabIcon}>+</Text>
//       </TouchableOpacity>

//       {/* MODAL FORM */}
//       <Modal visible={modalVisible} animationType="slide" transparent={true}>
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContainer}>
//             <Text style={styles.modalTitle}>{editingId ? 'Edit Expense' : 'Add Expense'}</Text>

//             <Picker selectedValue={category} onValueChange={setCategory}>
//               <Picker.Item label="Select a Category" value="" />
//               {categories.map(cat => (
//                 <Picker.Item key={cat.id} label={cat.name} value={cat.name} />
//               ))}
//             </Picker>

//             <Picker selectedValue={kakeiboType} onValueChange={setKakeiboType}>
//               <Picker.Item label="Select Kakeibo Type" value="" />
//               <Picker.Item label="Need" value="Need" />
//               <Picker.Item label="Wants" value="Wants" />
//               <Picker.Item label="Luxury" value="Luxury" />
//               <Picker.Item label="Unexpected" value="Unexpected" />
//             </Picker>

//             <TextInput placeholder="Amount" keyboardType="numeric" value={amount} onChangeText={setAmount} style={styles.input} />
//             <TextInput placeholder="Spent To" value={spent_to} onChangeText={setSpent_to} style={styles.input} />
//             <TextInput placeholder="Spent At" value={spentAt} onChangeText={setSpentAt} style={styles.input} />
//             <TextInput placeholder="Remarks" value={remarks} onChangeText={setRemarks} style={styles.input} />

//             <TouchableOpacity onPress={() => setShowDatePicker(true)}>
//               <Text>{formatDate(date)}</Text>
//             </TouchableOpacity>

//             {showDatePicker && (
//               <DateTimePicker
//                 value={date}
//                 mode="date"
//                 display="default"
//                 onChange={(event, selectedDate) => {
//                   setShowDatePicker(false);
//                   if (selectedDate) setDate(selectedDate);
//                 }}
//               />
//             )}

//             <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
//               <Text style={styles.saveButtonText}>{editingId ? 'Update' : 'Save'}</Text>
//             </TouchableOpacity>

//             <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.cancelButton}>
//               <Text style={styles.cancelButtonText}>Close</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>
//     </LinearGradient>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 15 },
//   header: { fontSize: 22, fontWeight: 'bold', color: '#333', textAlign: 'center', marginBottom: 10 },
//   totalCard: {
//     backgroundColor: '#1565C0',
//     padding: 15,
//     borderRadius: 10,
//     marginBottom: 15,
//     alignItems: 'center'
//   },
//   totalTitle: { color: '#fff', fontSize: 14 },
//   totalAmount: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
//   filterContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
//   filterPicker: { flex: 1, marginHorizontal: 5, backgroundColor: '#fff', borderRadius: 8 },
//   listContainer: { paddingBottom: 100 },
//   expenseItem: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     backgroundColor: '#fff',
//     padding: 12,
//     borderRadius: 8,
//     marginBottom: 10,
//     elevation: 1,
//   },
//   expenseText: { fontSize: 16, fontWeight: '600' },
//   expenseSub: { fontSize: 12, color: '#666' },
//   actions: { flexDirection: 'row', gap: 10, alignItems: 'center' },
//   fab: {
//     position: 'absolute',
//     bottom: 30,
//     right: 30,
//     backgroundColor: '#1565C0',
//     width: 60,
//     height: 60,
//     borderRadius: 30,
//     justifyContent: 'center',
//     alignItems: 'center',
//     elevation: 4
//   },
//   fabIcon: { color: '#fff', fontSize: 28 },
//   modalOverlay: {
//     flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center'
//   },
//   modalContainer: {
//     backgroundColor: '#fff', padding: 20, borderRadius: 10, width: '90%'
//   },
//   modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
//   input: {
//     borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 8, marginVertical: 5
//   },
//   saveButton: {
//     backgroundColor: '#1565C0', padding: 12, borderRadius: 8, marginTop: 10, alignItems: 'center'
//   },
//   saveButtonText: { color: '#fff', fontWeight: 'bold' },
//   cancelButton: {
//     marginTop: 10, alignItems: 'center'
//   },
//   cancelButtonText: { color: 'red' }
// });


// import React, { useState, useEffect, useCallback, useMemo } from 'react';
// import {
//   View,
//   TextInput,
//   StyleSheet,
//   Text,
//   Alert,
//   FlatList,
//   TouchableOpacity,
//   Modal,
//   ScrollView,
// } from 'react-native';
// import { useFocusEffect } from 'expo-router';
// import { Picker } from '@react-native-picker/picker';
// import DateTimePicker from '@react-native-community/datetimepicker';
// import { FontAwesome } from '@expo/vector-icons';
// import { LinearGradient } from 'expo-linear-gradient';
// import { useNavigation } from '@react-navigation/native';

// import {
//   insertExpense,
//   updateExpense,
//   getCategories,
//   getExpenses,
//   deleteExpense,
// } from './db';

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
//   const [modalVisible, setModalVisible] = useState(false);


//   const navigation = useNavigation();
//   const [filterKakeibo, setFilterKakeibo] = useState('');
//   const [filterCategory, setFilterCategory] = useState('');

//   const [helpVisible, setHelpVisible] = useState(false); // 🔹 new state for help modal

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

//   const fetchCategories = () => {
//     getCategories((fetchedCategories) => {
//       if (!fetchedCategories || fetchedCategories.length === 0) {
//         setCategories([]);
//       } else {
//         const activeCategories = fetchedCategories.filter(cat => cat.active === 1);
//         setCategories(activeCategories.length ? activeCategories : []);
//       }
//     });
//   };

//   const fetchExpenses = () => {
//     getExpenses((fetchedExpenses) => {
//       setExpenses(fetchedExpenses || []);
//     });
//   };

//   const handleEdit = (expense) => {
//     setCategory(expense.category_id);
//     setKakeiboType(expense.kakeibo_type);
//     setSpentAt(expense.spent_at);
//     setSpent_to(expense.spent_to);
//     setRemarks(expense.remarks);
//     setAmount(expense.amount_spent.toString());
//     setDate(new Date(expense.date));
//     setEditingId(expense.id);
//     setModalVisible(true);
//   };

//   const handleDelete = (id) => {
//     Alert.alert(
//       'Delete Expense',
//       'Are you sure you want to delete this expense?',
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Delete',
//           style: 'destructive',
//           onPress: async () => {
//             try {
//               await deleteExpense(id);
//               setExpenses(prev => prev.filter(item => item.id !== id));
//               Alert.alert('Success', 'Expense deleted successfully');
//               fetchExpenses();
//             } catch (err) {
//               console.error(err);
//               Alert.alert('Error', 'Could not delete this expense.');
//             }
//           },
//         },
//       ],
//       { cancelable: true }
//     );
//   };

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
//       setModalVisible(false);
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

//   const totalExpense = useMemo(
//     () => expenses.reduce((sum, e) => sum + Number(e.amount_spent), 0),
//     [expenses]
//   );

//   const filteredExpenses = useMemo(() => {
//     return expenses.filter(e => {
//       const matchType = filterKakeibo ? e.kakeibo_type === filterKakeibo : true;
//       const matchCat = filterCategory ? e.category_id === filterCategory : true;
//       return matchType && matchCat;
//     });
//   }, [expenses, filterKakeibo, filterCategory]);

//   const renderExpenseItem = ({ item }) => (
//     <View style={styles.expenseItem}>
//       <View>
//         <Text style={styles.expenseText}>{item.category_id} - ₹{item.amount_spent}</Text>
//         <Text style={styles.expenseSub}>{item.spent_to} at {item.spent_at}</Text>
//         <Text style={styles.expenseSub}>{item.date}</Text>
//       </View>
//       <View style={styles.actions}>
//         <TouchableOpacity onPress={() => handleEdit(item)}>
//           <FontAwesome name="edit" size={20} color="#1565C0" />
//         </TouchableOpacity>
//         <TouchableOpacity onPress={() => handleDelete(item.id)}>
//           <FontAwesome name="trash" size={20} color="red" />
//         </TouchableOpacity>
//       </View>
//     </View>
//   );

//   const kakeiboOptions = [
//     { type: 'Need', color: '#4CAF50', icon: 'shopping-cart' },
//     { type: 'Wants', color: '#2196F3', icon: 'heart' },
//     { type: 'Luxury', color: '#9C27B0', icon: 'diamond' },
//     { type: 'Unexpected', color: '#FF5722', icon: 'exclamation' },
//   ];

//   return (
//     <LinearGradient colors={['#f5f5f5', '#f5f5f5']} style={styles.container}>

//        <View style={styles.headerRow}>
//         {/* <TouchableOpacity onPress={() => navigation.openDrawer()}>
//           <FontAwesome name="bars" size={24} color="#555" />
//         </TouchableOpacity> */}

//         <Text style={styles.header}>Expense Tracker</Text>
//              <TouchableOpacity onPress={() => setHelpVisible(true)}>

//           <FontAwesome name="question-circle" size={24} color="#555" />

//         </TouchableOpacity>
//       </View>

//       <View style={styles.totalCard}>
//         <Text style={styles.totalTitle}>Total Expense</Text>
//         <Text style={styles.totalAmount}>₹{totalExpense}</Text>
//       </View>

//       <View style={styles.filterContainer}>
//         <Picker
//           selectedValue={filterKakeibo}
//           onValueChange={setFilterKakeibo}
//           style={styles.filterPicker}
//         >
//           <Picker.Item label="All Types" value="" />
//           <Picker.Item label="Need" value="Need" />
//           <Picker.Item label="Wants" value="Wants" />
//           <Picker.Item label="Luxury" value="Luxury" />
//           <Picker.Item label="Unexpected" value="Unexpected" />
//         </Picker>

//         <Picker
//           selectedValue={filterCategory}
//           onValueChange={setFilterCategory}
//           style={styles.filterPicker}
//         >
//           <Picker.Item label="All Categories" value="" />
//           {categories.map(cat => (
//             <Picker.Item key={cat.id} label={cat.name} value={cat.name} />
//           ))}
//         </Picker>
//       </View>

//       <FlatList
//         data={filteredExpenses}
//         keyExtractor={item => item.id.toString()}
//         renderItem={renderExpenseItem}
//         contentContainerStyle={styles.listContainer}
//         ListEmptyComponent={()=>
//             expenses.length === 0 ? (
//                 <View style={styles.emptyContainer}>
//                     <Text style={styles.emptyText}>No expenses found.</Text>
//                 </View>
//             ) : null
//         }
//       />

//       <TouchableOpacity style={styles.fab} onPress={() => setModalVisible(true)}>
//         <Text style={styles.fabIcon}>+</Text>
//       </TouchableOpacity>

//       <Modal visible={modalVisible} animationType="slide" transparent={true}>
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContainer}>
//             <ScrollView>
//               <Text style={styles.modalTitle}>{editingId ? 'Edit Expense' : 'Add Expense'}</Text>

//               <Picker selectedValue={category} onValueChange={setCategory}>
//                 <Picker.Item label="Select a Category" value="" />
//                 {categories.map(cat => (
//                   <Picker.Item key={cat.id} label={cat.name} value={cat.name} />
//                 ))}
//               </Picker>

//               {/* ✅ Kakeibo Type Round Buttons */}
//               <View style={styles.kakeiboRow}>
//                 {kakeiboOptions.map(opt => (
//                   <TouchableOpacity
//                     key={opt.type}
//                     style={[
//                       styles.kakeiboCircle,
//                       { backgroundColor: opt.color, opacity: kakeiboType === opt.type ? 1 : 0.6}
//                     ]}
//                     onPress={() => setKakeiboType(opt.type)}
//                   >
//                     <FontAwesome name={opt.icon} size={15} color="#fff" />
//                     <Text style={styles.kakeiboLabel}>{opt.type}</Text>
//                   </TouchableOpacity>
//                 ))}
//               </View>

//               <TextInput placeholder="Amount" keyboardType="numeric" value={amount} onChangeText={setAmount} style={styles.input} />
//               <TextInput placeholder="Spent To" value={spent_to} onChangeText={setSpent_to} style={styles.input} />
//               <TextInput placeholder="Spent At" value={spentAt} onChangeText={setSpentAt} style={styles.input} />
//               <TextInput placeholder="Remarks" value={remarks} onChangeText={setRemarks} style={styles.input} />

//               <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
//                 <Text style={styles.saveButtonText}>Save</Text>
//               </TouchableOpacity>

//               <TouchableOpacity style={styles.cancelButton} onPress={() => setModalVisible(false)}>
//                 <Text style={styles.cancelButtonText}>Cancel</Text>
//               </TouchableOpacity>
//             </ScrollView>
//           </View>
//         </View>
//       </Modal>

//          {/* 🔹 Help Modal */}
//       <Modal visible={helpVisible} animationType="slide" transparent={true}>
//         <View style={styles.modalOverlay}>
//           <View style={styles.helpContainer}>
//             <Text style={styles.helpTitle}>📖 Expense Tracker Guide</Text>
//             <ScrollView>
//               <Text style={styles.helpText}>
//                 • Use the "+" button to add a new expense.
//                 {"\n\n"}• Choose a Category and a Kakeibo type (Need, Want, Luxury, Unexpected).
//                 {"\n\n"}• Enter amount, whom you paid (Spent To), and where (Spent At).
//                 {"\n\n"}• Tap on an expense to edit or delete it using the icons.
//                 {"\n\n"}• Use the dropdown filters on top to view only specific categories or types.
//                 {"\n\n"}• The total expenses are shown at the top.
//               </Text>
//             </ScrollView>
//             <TouchableOpacity style={styles.closeHelpBtn} onPress={() => setHelpVisible(false)}>
//               <Text style={styles.closeHelpText}>Close</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>
//     </LinearGradient>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 16 },
//   headerRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//  // header: { fontSize: 22, fontWeight: 'bold', color: '#333' },
//   totalCard: {
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     padding: 16,
//     marginTop: 12,
//     alignItems: 'center',
//     elevation: 2,
//   },
//   header: { fontSize: 22, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
//   totalCard: { backgroundColor: '#1565C0', padding: 16, borderRadius: 12, marginBottom: 16, alignItems: 'center',elevation: 2 },
//   totalTitle: { color: '#fff', fontSize: 16 },
//   totalAmount: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
//   filterContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
//   filterPicker: { flex: 1, marginHorizontal: 5,color: '#360ac6ff', backgroundColor: '#fff', borderRadius: 15 },
//   listContainer: { paddingBottom: 80 },
//   expenseItem: { flexDirection: 'row', justifyContent: 'space-between', padding: 11, backgroundColor: '#fff', borderRadius: 10, marginVertical: 4, elevation: 2 },
//   expenseText: { fontSize: 13, fontWeight: 'bold' },
//   expenseSub: { fontSize: 12, color: '#555' },
//   actions: { flexDirection: 'row', gap: 10, alignItems: 'center' },
//   fab: { position: 'absolute', bottom: 20, right: 20, backgroundColor: '#1565C0', width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center' },
//   fabIcon: { color: '#fff', fontSize: 28 },

//   modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center' },
//   modalContainer: { backgroundColor: '#fff', borderRadius: 16, padding: 20, width: '90%', maxHeight: '90%' },
//   modalTitle: { fontSize: 18, fontWeight: 'bold', textAlign: 'center', marginBottom: 12 },

//   input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginVertical: 6 },

//   kakeiboRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 10 },
//   kakeiboCircle: { width: 70, height: 70, borderRadius: 35, justifyContent: 'center', alignItems: 'center' },
//   kakeiboLabel: { color: '#fff', fontSize: 9, marginTop: 4, textAlign: 'center' },

//   saveButton: { backgroundColor: '#1565C0', padding: 14, borderRadius: 10, marginTop: 12 },
//   saveButtonText: { color: '#fff', fontSize: 16, textAlign: 'center' },
//   cancelButton: { padding: 12, borderRadius: 10, marginTop: 8, backgroundColor: '#ccc' },
//   cancelButtonText: { textAlign: 'center', color: '#333' },
//     helpContainer: {
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     padding: 20,
//     width: '90%',
//     maxHeight: '80%',
//   },
//   helpTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 10, color: '#333' },
//   helpText: { fontSize: 13, color: '#444', lineHeight: 22 },
//   closeHelpBtn: {
//     backgroundColor: '#1565C0',
//     padding: 10,
//     borderRadius: 8,
//     marginTop: 16,
//     alignSelf: 'center',
//   },
//   closeHelpText: { color: '#fff', fontSize: 12,width:250, textAlign: 'center' ,},
//   emptyContainer: { alignItems: 'center', justifyContent: 'center', padding: 20 },
//   emptyText: { fontSize: 16, color: '#777', fontStyle: 'italic' },
// });


import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  Text,
  Alert,
  FlatList,
  TouchableOpacity,
  Modal,
  ScrollView,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Picker } from '@react-native-picker/picker';
import { FontAwesome } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import {
  insertExpense,
  updateExpense,
  getCategories,
  getExpenses,
  deleteExpense,
} from './db';

export default function Expense() {
  const [category, setCategory] = useState('');
  const [kakeiboType, setKakeiboType] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date());
  const [spent_to, setSpent_to] = useState('');
  const [spentAt, setSpentAt] = useState('');
  const [remarks, setRemarks] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [categories, setCategories] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [filterKakeibo, setFilterKakeibo] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [helpVisible, setHelpVisible] = useState(false);

  const kakeiboOptions = [
    { type: 'Need', color: '#4CAF50', icon: 'shopping-cart' },
    { type: 'Wants', color: '#2196F3', icon: 'heart' },
    { type: 'Luxury', color: '#9C27B0', icon: 'diamond' },
    { type: 'Unexpected', color: '#FF5722', icon: 'exclamation' },
  ];

  // Fetch categories and expenses
  useFocusEffect(
    useCallback(() => {
      fetchCategories();
      fetchExpenses();
    }, [])
  );

  useEffect(() => {
    fetchCategories();
    fetchExpenses();
  }, []);

  const fetchCategories = () => {
    getCategories((fetchedCategories) => {
      const activeCategories = fetchedCategories?.filter(c => c.active === 1) || [];
      setCategories(activeCategories);
    });
  };

  const fetchExpenses = () => {
    getExpenses((fetchedExpenses) => {
      setExpenses(fetchedExpenses || []);
    });
  };

  const handleEdit = (expense) => {
    setCategory(expense.category_id);
    setKakeiboType(expense.kakeibo_type);
    setSpentAt(expense.spent_at);
    setSpent_to(expense.spent_to);
    setRemarks(expense.remarks);
    setAmount(expense.amount_spent.toString());
    setDate(new Date(expense.date));
    setEditingId(expense.id);
    setModalVisible(true);
  };

  const handleCancel = () => {
    resetForm();
    setModalVisible(false);
  }

  const handleDelete = (id) => {
    Alert.alert(
      'Delete Expense',
      'Are you sure you want to delete this expense?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteExpense(id);
              setExpenses(prev => prev.filter(item => item.id !== id));
            } catch (err) {
              Alert.alert('Error', 'Could not delete this expense.');
            }
          },
        },
      ]
    );
  };

  const handleSave = async () => {
    if (category && kakeiboType && amount && spent_to && spentAt) {
      const formattedDate = date.toISOString().split('T')[0];
      if (editingId !== null) {
        await updateExpense(editingId, category, kakeiboType, amount, formattedDate, spent_to, spentAt, remarks);
        setEditingId(null);
      } else {
        await insertExpense(category, kakeiboType, amount, formattedDate, spent_to, spentAt, remarks);
      }
      resetForm();
      setModalVisible(false);
    } else {
      Alert.alert('Validation Error', 'Please fill in all required fields');
    }
  };

  const resetForm = () => {
    setCategory('');
    setKakeiboType('');
    setAmount('');
    setDate(new Date());
    setSpent_to('');
    setSpentAt('');
    setRemarks('');
    fetchExpenses();
  };

  const totalExpense = useMemo(() => expenses.reduce((sum, e) => sum + Number(e.amount_spent), 0), [expenses]);

  const filteredExpenses = useMemo(() => {
    return expenses.filter(e => {
      const matchType = filterKakeibo ? e.kakeibo_type === filterKakeibo : true;
      const matchCat = filterCategory ? e.category_id === filterCategory : true;
      return matchType && matchCat;
    });
  }, [expenses, filterKakeibo, filterCategory]);

  const getKakeiboColor = (type) => {
    switch (type) {
      case 'Need': return '#4Caf50';
      case 'Wants': return '#2196F3';
      case 'Luxury': return '#9C27B0';
      case 'Unexpected': return '#FF5722';
      default: return '#777';
    }
  };
  const types = ['Need', 'Wants', 'Luxury', 'Unexpected'];

  //  kakeiboOptions.find(o => o.type === type)?.color || '#ccc';

  // const renderExpenseItem = ({ item }) => (
  //   <View style={[styles.expenseItem, { borderLeftColor: getKakeiboColor(item.kakeibo_type), borderLeftWidth: 5 }]}>
  //     <View>
  //       <Text style={styles.expenseText}>{item.category_id}  ₹{item.amount_spent}</Text>
  //       <Text style={styles.expenseSub}>{item.spent_to} at {item.spent_at}</Text>
  //       <Text style={styles.expenseSub}>{item.date}</Text>
  //       {/* <Text style={styles.expensekakeibo}>{item.kakeibo_type}</Text> */}
  //     </View>
  //     <View style={styles.actions}>
  //       <TouchableOpacity onPress={() => handleEdit(item)}>
  //         <FontAwesome name="edit" size={20} color="#1565C0" />
  //       </TouchableOpacity>
  //       <TouchableOpacity onPress={() => handleDelete(item.id)}>
  //         <FontAwesome name="trash" size={20} color="red" />
  //       </TouchableOpacity>
  //     </View>
  //   </View>
  // );
  const renderExpenseItem = ({ item }) => (
    <View style={styles.expenseItem}>

      <View>
        <Text style={styles.expenseText}>{item.category_id} - ₹{item.amount_spent}</Text>
        <Text style={styles.expenseSub}>{item.spent_to} at {item.spent_at}</Text>
        <Text style={styles.expenseSub}>{item.date}</Text>
      </View>

      {/* Middle Kakeibo Badge */}
      {/* <View style={[styles.expenseKakeiboBadge, { backgroundColor: getKakeiboColor(item.kakeibo_type) }]}>
      <Text style={styles.expenseKakeiboText}>{item.kakeibo_type}</Text>
    </View>  */}

      <View style={styles.actions}>
        <View style={[styles.expenseKakeiboBadge, { backgroundColor: getKakeiboColor(item.kakeibo_type) }]}>
          <Text style={styles.expenseKakeiboText}>{item.kakeibo_type}</Text>
        </View>
        <TouchableOpacity onPress={() => handleEdit(item)}>
          <FontAwesome name="edit" size={20} color="#1565C0" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleDelete(item.id)}>
          <FontAwesome name="trash" size={20} color="red" />
        </TouchableOpacity>
      </View>
    </View>
  );


  return (
    <LinearGradient colors={['#f5f5f5', '#f5f5f5']} style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.header}>Expense Tracker</Text>
        <TouchableOpacity onPress={() => setHelpVisible(true)}>
          <FontAwesome name="question-circle" size={24} color="#555" />
        </TouchableOpacity>
      </View>

      <View style={styles.totalCard}>
        <Text style={styles.totalTitle}>Total Expense</Text>
        <Text style={styles.totalAmount}>₹{totalExpense}</Text>
      </View>

      <View style={styles.filterContainer}>
        
        <Picker selectedValue={filterKakeibo} onValueChange={setFilterKakeibo} style={styles.filterPicker}>
          <Picker.Item label="Kakeibo Types" value="" />
          {kakeiboOptions.map(opt => <Picker.Item key={opt.type} label={opt.type} value={opt.type} />)}
        </Picker>

        <Picker selectedValue={filterCategory} onValueChange={setFilterCategory} style={styles.filterPicker}>
          <Picker.Item label="All Categories" value="" />
          {categories.map(cat => (
            <Picker.Item key={cat.id} label={cat.name} value={cat.name} />
          ))}
        </Picker>
      </View>

      <FlatList
        data={filteredExpenses}
        keyExtractor={item => item.id.toString()}
        renderItem={renderExpenseItem}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No expenses found.</Text>
          </View>
        )}
      />

      <TouchableOpacity style={styles.fab} onPress={() => setModalVisible(true)}>
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>

      {/* Add/Edit Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <ScrollView>
              <Text style={styles.modalTitle}>{editingId ? 'Edit Expense' : 'Add Expense'}</Text>





              <View>
                <Text style={styles.inputLabel}>Select a Category</Text>
                <View style={styles.selectBox}>
                  <Picker
                    selectedValue={category}
                    onValueChange={setCategory}
                    style={styles.picker}
                  >
                    <Picker.Item label="Select a Category" value="" />
                    {categories.map(cat => (
                      <Picker.Item key={cat.id} label={cat.name} value={cat.name} />
                    ))}
                  </Picker>
                </View>

                <Text style={styles.KakeiboHeader}> Kakeibo Types</Text>
                <View style={styles.kakeiboRow}>
                  {kakeiboOptions.map(opt => (
                    <TouchableOpacity
                      key={opt.type}
                      style={[styles.kakeiboCircle, { backgroundColor: opt.color, opacity: kakeiboType === opt.type ? 1 : 0.6 }]}
                      onPress={() => setKakeiboType(opt.type)}
                    >
                      <FontAwesome name={opt.icon} size={15} color="#fff" />
                      <Text style={styles.kakeiboLabel}>{opt.type}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View>
                 <Text style={styles.KakeiboHeader}> Amount</Text>
                <TextInput placeholder="Amount" keyboardType="numeric" value={amount} onChangeText={setAmount} style={styles.input} />
              </View>
              <View>
                 <Text style={styles.KakeiboHeader}> Spent To</Text>
                <TextInput placeholder="Spent To" value={spent_to} onChangeText={setSpent_to} style={styles.input} />
              </View>
              <View>
                 <Text style={styles.KakeiboHeader}> Spent At</Text>
              <TextInput placeholder="Spent At" value={spentAt} onChangeText={setSpentAt} style={styles.input} />
              </View>
              <View>
                 <Text style={styles.KakeiboHeader}> Remarks</Text>
              <TextInput placeholder="Remarks" value={remarks} onChangeText={setRemarks} style={styles.input} />
                </View>
              <View style={styles.buttonContainer}>
              
                <TouchableOpacity style={styles.cancelButton} onPress={() => handleCancel()}>
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>

                  <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                  <Text style={styles.saveButtonText}>Save</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Help Modal */}
      <Modal visible={helpVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.helpContainer}>
            <Text style={styles.helpTitle}>📖 Expense Tracker Guide</Text>
            <ScrollView>
              <Text style={styles.helpText}>
                • Use the "+" button to add a new expense.
                {"\n\n"}• Choose a Category and a Kakeibo type (Need, Want, Luxury, Unexpected).
                {"\n\n"}• Enter amount, whom you paid (Spent To), and where (Spent At).
                {"\n\n"}• Tap on an expense to edit or delete it using the icons.
                {"\n\n"}• Use the dropdown filters on top to view only specific categories or types.
                {"\n\n"}• The total expenses are shown at the top.
              </Text>
            </ScrollView>
            <TouchableOpacity style={styles.closeHelpBtn} onPress={() => setHelpVisible(false)}>
              <Text style={styles.closeHelpText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  selectBox: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    backgroundColor: '#fff',
    height: 45,
    justifyContent: 'center',
    marginVertical: 10,
    paddingHorizontal: 5,
  },

  picker: {
    height: 45,
    width: '100%',
  },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
  totalCard: { backgroundColor: '#1565C0', padding: 16, borderRadius: 12, marginBottom: 16, alignItems: 'center', elevation: 2 },
  totalTitle: { color: '#fff', fontSize: 16 },
  totalAmount: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  filterContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  filterPicker: { flex: 1, marginHorizontal: 5, color: '#360ac6ff', backgroundColor: '#fff', borderRadius: 15 },
  listContainer: { paddingBottom: 80 },
  expenseItem: { display: 'grid', flexDirection: 'row', justifyContent: 'space-between', padding: 11, backgroundColor: '#fff', borderRadius: 10, marginVertical: 4, elevation: 2 },
  expenseText: { fontSize: 13, fontWeight: 'bold' },// flex: 2,fontSize: 16,color: '#333',
  expenseSub: { fontSize: 12, color: '#555' },
  actions: { flexDirection: 'row', gap: 19, alignItems: 'center' },
  fab: { position: 'absolute', bottom: 20, right: 20, backgroundColor: '#1565C0', width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center' },
  fabIcon: { color: '#fff', fontSize: 28 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center' },
  modalContainer: { backgroundColor: '#fff', borderRadius: 16, padding: 20, width: '90%', maxHeight: '90%' },
  modalTitle: { fontSize: 18, fontWeight: 'bold', textAlign: 'center', marginBottom: 12 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginVertical: 6 },
  kakeiboRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 10 },
  kakeiboCircle: { width: 70, height: 70, borderRadius: 35, justifyContent: 'center', alignItems: 'center' },
  kakeiboLabel: { color: '#fff', fontSize: 9, marginTop: 4, textAlign: 'center' },
   buttonContainer: { flexDirection: 'row', justifyContent: 'space-between' },
  saveButton: { backgroundColor: '#1565C0', paddingVertical: 10, marginRight:10,paddingHorizontal: 25, borderRadius: 10, marginTop: 8 },
  saveButtonText: { color: '#fff', fontSize: 16, textAlign: 'center' },
  cancelButton: { padding: 12, borderRadius: 10, marginTop: 8, marginLeft:10, paddingVertical: 10, paddingHorizontal: 25, backgroundColor: '#ccc' },
  cancelButtonText: { textAlign: 'center', color: '#333' },
  helpContainer: { backgroundColor: '#fff', borderRadius: 12, padding: 20, width: '90%', maxHeight: '80%' },
  helpTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 10, color: '#333' },
  helpText: { fontSize: 13, color: '#444', lineHeight: 22 },
  closeHelpBtn: { backgroundColor: '#1565C0', padding: 10, borderRadius: 8, marginTop: 16, alignSelf: 'center' },
  closeHelpText: { color: '#fff', fontSize: 12, width: 250, textAlign: 'center' },
  emptyContainer: { alignItems: 'center', justifyContent: 'center', padding: 20 },
  emptyText: { fontSize: 16, color: '#777', fontStyle: 'italic' },
  expenseKakeiboBadge: {
    paddingVertical: 2,
    paddingHorizontal: 2,
    width: 60,
    height: 20,
    borderRadius: 3,
    alignSelf: 'center',
    marginHorizontal: 4, // spacing from other content

  },
  expenseKakeiboText: {
    color: '#fff',
    fontSize: 8,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  kakeiboHeader: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
    textAlign: 'left', // or 'center' if you want it centered
  },

});
