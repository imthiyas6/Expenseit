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
import DateTimePicker from '@react-native-community/datetimepicker';
import { FontAwesome } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { insertIncome,updateIncome,getIncomes,deleteIncome,getCategories } from './db';
// import { insertIncome, updateIncome, getIncomes, deleteIncome, getCategories } from './db';

export default function IncomeScreen() {
  const [category, setCategory] = useState('');
  const [source, setSource] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [categories, setCategories] = useState([]);
  const [incomes, setIncomes] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);

  const [filterCategory, setFilterCategory] = useState('');

  useFocusEffect(
    useCallback(() => {
      fetchCategories();
      fetchIncomes();
    }, [])
  );

  useEffect(() => {
    fetchCategories();
    fetchIncomes();
  }, []);

  const fetchCategories = () => {
    getCategories((fetchedCategories) => {
      if (!fetchedCategories || fetchedCategories.length === 0) {
        setCategories([]);
      } else {
        setCategories(fetchedCategories);
      }
    });
  };

  const fetchIncomes = () => {
    getIncomes((fetchedIncomes) => setIncomes(fetchedIncomes || []));
  };

  const handleSave = async () => {
    if (source && amount ) {
      const formattedDate = date.toISOString().split('T')[0];
      if (editingId !== null) {
        await updateIncome(editingId, source, amount, formattedDate);
        setEditingId(null);
      } else {
        await insertIncome(source, amount, formattedDate);
      }
      resetForm();
      setModalVisible(false);
    } else {
      Alert.alert('Validation Error', 'Please fill in all required fields');
    }
  };

  const resetForm = () => {
    setSource('');
    setAmount('');
  //  setCategory('');
    setDate(new Date());
    fetchIncomes();
  };

  const handleEdit = (income) => {
   // setCategory(income.category_id);
    setSource(income.source);
    setAmount(income.amount.toString());
    setDate(new Date(income.date));
    setEditingId(income.id);
    setModalVisible(true);
  };

  const handleDelete = async (id) => {
    Alert.alert(
      'Delete Income',
      'Are you sure you want to delete this income?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteIncome(id);
              setIncomes(prev => prev.filter(item => item.id !== id));
            } catch (err) {
              Alert.alert('Error', 'Could not delete this income.');
            }
          },
        },
      ],
      { cancelable: true }
    );
  };

  const handleCancel = () => {
    resetForm();
    setModalVisible(false);
  }

  const totalIncome = useMemo(
    () => incomes.reduce((sum, e) => sum + Number(e.amount), 0),
    [incomes]
  );

  const filteredIncomes = useMemo(() => {
    return incomes.filter(e => (filterCategory ? e.category_id === filterCategory : true));
  }, [incomes, filterCategory]);

  const renderIncomeItem = ({ item }) => (
    <View style={styles.item}>
      <View>
        <Text style={styles.itemText}>{item.category_id} + ₹{item.amount}</Text>
        <Text style={styles.itemSub}>{item.source}</Text>
        <Text style={styles.itemSub}>{item.date}</Text>
      </View>
      <View style={styles.actions}>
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
      <Text style={styles.header}>Income Tracker</Text>

      <View style={styles.totalCard}>
        <Text style={styles.totalTitle}>Total Income</Text>
        <Text style={styles.totalAmount}>₹{totalIncome}</Text>
      </View>

      <View style={styles.filterContainer}>
        {/* <Picker
          selectedValue={filterCategory}
          onValueChange={setFilterCategory}
          style={styles.filterPicker} 
        >
          {/* <Picker.Item label="All Categories" value="" />
          {categories.map(cat => (
            <Picker.Item key={cat.id} label={cat.name} value={cat.name} />
          ))}
        </Picker> */}
      </View>

      <FlatList
        data={filteredIncomes}
        keyExtractor={item => item.id.toString()}
        renderItem={renderIncomeItem}
        contentContainerStyle={styles.listContainer}
         ListEmptyComponent={() => 
    incomes.length === 0 ? (
                   <View style={styles.emptyContainer}>
                     <Text style={styles.emptyText}>No incomes yet</Text>
                   </View>
                 ) : null
               }
      />

      <TouchableOpacity style={styles.fab} onPress={() => setModalVisible(true)}>
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>

      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <ScrollView>
              <Text style={styles.modalTitle}>{editingId ? 'Edit Income' : 'Add Income'}</Text>

              {/* <Picker selectedValue={category} onValueChange={setCategory}>
                <Picker.Item label="Select a Category" value="" />
                {categories.map(cat => (
                  <Picker.Item key={cat.id} label={cat.name} value={cat.name} />
                ))}
              </Picker> */}

              <TextInput
                placeholder="Source"
                value={source}
                onChangeText={setSource}
                style={styles.input}
              />
              <TextInput
                placeholder="Amount"
                value={amount}
                onChangeText={setAmount}
                keyboardType="numeric"
                style={styles.input}
              />

              <TextInput
                placeholder="Date"
                value={date.toDateString()}
                editable={false}
                style={styles.input}
              />
              <TouchableOpacity onPress={() => setShowDatePicker(true)} style={styles.datePickerBtn}>
                <FontAwesome name="calendar" size={24} color="#1565C0" />
              </TouchableOpacity>

              {showDatePicker && (
                <DateTimePicker
                  value={date}
                  mode="date"
                  display="spinner"
                  onChange={(event, selectedDate) => {
                    const currentDate = selectedDate || date;
                    setShowDatePicker(false);
                    setDate(currentDate);
                  }}
                />
              )}

              <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveButtonText}>{editingId ? 'Update' : 'Save'}</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.cancelButton} onPress={() =>handleCancel()}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
  totalCard: { backgroundColor: '#1565C0', padding: 16, borderRadius: 12, marginBottom: 16, alignItems: 'center' },
  totalTitle: { color: '#fff', fontSize: 16 },
  totalAmount: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  filterContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  filterPicker: { flex: 1, marginHorizontal: 5 },
  listContainer: { paddingBottom: 80 },
  item: { flexDirection: 'row', justifyContent: 'space-between', padding: 12, backgroundColor: '#fff', borderRadius: 10, marginVertical: 4, elevation: 2 },
  itemText: { fontSize: 13, fontWeight: 'bold', color: '#333' },
  itemSub: { fontSize: 12, color: '#777' },
  actions: { flexDirection: 'row', gap: 19, alignItems: 'center' },
  fab: { position: 'absolute', bottom: 20, right: 20, backgroundColor: '#1565C0', width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center' },
  fabIcon: { color: '#fff', fontSize: 28 },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center' },
  modalContainer: { backgroundColor: '#fff', borderRadius: 16, padding: 20, width: '90%', maxHeight: '90%' },
  modalTitle: { fontSize: 18, fontWeight: 'bold', textAlign: 'center', marginBottom: 12 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 10, padding: 12, marginVertical: 8 },
  datePickerBtn: { marginBottom: 12, alignItems: 'flex-end' },
  saveButton: { backgroundColor: '#1565C0', padding: 14, borderRadius: 10, marginTop: 12 },
  saveButtonText: { color: '#fff', fontSize: 16, textAlign: 'center' },
  cancelButton: { backgroundColor: '#ccc', padding: 12, borderRadius: 10, marginTop: 8 },
  cancelButtonText: { textAlign: 'center', color: '#333' },
    emptyContainer: { alignItems: 'center', justifyContent: 'center', padding: 20 },
  emptyText: { fontSize: 16, color: '#777', fontStyle: 'italic' },
});



// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   TextInput,
//   Text,
//   StyleSheet,
//   Alert,
//   TouchableOpacity,
//   FlatList,
//   Platform,
//   SafeAreaView,
//   KeyboardAvoidingView,
// } from 'react-native';
// import DateTimePicker from '@react-native-community/datetimepicker';
// import { insertIncome, getIncomes, updateIncome, deleteIncome } from './db';
// import { FontAwesome } from '@expo/vector-icons';
// import { LinearGradient } from 'expo-linear-gradient';

// export default function IcomeScreen() {
//   const [source, setSource] = useState('');
//   const [amount, setAmount] = useState('');
//   const [date, setDate] = useState(new Date());
//   const [showDatePicker, setShowDatePicker] = useState(false);
//   const [incomes, setIncomes] = useState([]);
//   const [editingId, setEditingId] = useState(null);

//   useEffect(() => {
//     fetchIncomes();
//   }, []);

//   const fetchIncomes = () => {
//     getIncomes((rows) => setIncomes(rows));
//   };

//   const handleSave = async () => {
//     if (source.trim() && amount) {
//       const formattedDate = date.toISOString().split('T')[0];
//       if (editingId !== null) {
//         await updateIncome(editingId, source, amount, formattedDate);
//         Alert.alert('Success', 'Income updated successfully');
//         setEditingId(null);
//       } else {
//         await insertIncome(source, amount, formattedDate);
//         Alert.alert('Success', 'Income saved successfully');
//       }
//       setSource('');
//       setAmount('');
//       setDate(new Date());
//       fetchIncomes();
//     } else {
//       Alert.alert('Validation Error', 'Please enter all fields');
//     }
//   };

//   const handleEdit = (income) => {
//     setSource(income.source);
//     setAmount(income.amount.toString());
//     setDate(new Date(income.date));
//     setEditingId(income.id);
//   };

//   const handleDelete = async (id) => {
//     // Ask for confirmation
//     Alert.alert(
//       'Delete Income',
//       'Are you sure you want to delete this Income ?',
//       [
//         {text: 'Cancel',style:'cancel'},
//         {
//           text:'Delete',
//           style: 'destructive',
//           onPress:async () => {
//             try {
//               //Do the real work
//               await deleteIncome(id);
//               //update list immediately -save one round-trip to db
//               setIncomes(prev => prev.filter(item => item.id !==id));
//             } catch (err) {
//               console.error(err);
//               Alert.alert('Error','Could not delete this income.');
//             }
//           },
//         },
//       ],
//       { cancelable:true}
//     );
//   };

//   const formatDate = (date) => date.toDateString();

//   return (
//     <LinearGradient colors={['#f0f4f8', '#e2e8f0']} style={{ flex: 1 }}>
//       <SafeAreaView style={{ flex: 1 }}>
//         <KeyboardAvoidingView
//           style={{ flex: 1, padding: 16 }}
//           behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//         >
//           <Text style={styles.title}>Add Income</Text>

//           <View style={styles.panel}>
//             <TextInput
//               style={styles.input}
//               value={source}
//               onChangeText={setSource}
//               placeholder="Source of Income"
//               placeholderTextColor="#666"
//             />
//             <TextInput
//               style={styles.input}
//               value={amount}
//               onChangeText={setAmount}
//               keyboardType="numeric"
//               placeholder="Income Amount"
//               placeholderTextColor="#666"
//             />

//             <View style={styles.dateRow}>
//               <TextInput
//                 style={[styles.input, { flex: 1 }]}
//                 value={formatDate(date)}
//                 editable={false}
//                 placeholder="Select Date"
//                 placeholderTextColor="#666"
//               />
//               <TouchableOpacity onPress={() => setShowDatePicker(true)}>
//                 <FontAwesome
//                   name="calendar"
//                   size={24}
//                   color="#4b5563"
//                   style={{ marginLeft: 12 }}
//                 />
//               </TouchableOpacity>
//             </View>

//             {showDatePicker && (
//               <DateTimePicker
//                 value={date}
//                 mode="date"
//                 display="default"
//                 onChange={(event, selectedDate) => {
//                   const currentDate = selectedDate || date;
//                   setShowDatePicker(false);
//                   setDate(currentDate);
//                 }}
//               />
//             )}

//             <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
//               <Text style={styles.saveButtonText}>
//                 {editingId !== null ? 'Update Income' : 'Save Income'}
//               </Text>
//             </TouchableOpacity>
//           </View>
          
//               <View style={styles.listHeader}>
//             <Text style={[styles.headerText, { flex: 1 }]}>Source</Text>
//             <Text style={[styles.headerText, { flex: 1, textAlign: 'center' }]}>Amount</Text>
//             <Text style={[styles.headerText, { flex: 0.6, textAlign: 'right' }]}>Actions</Text>
//           </View>

//           <FlatList
//             data={incomes}
//             keyExtractor={(item) => item.id.toString()}
//             contentContainerStyle={{ paddingBottom: 30 }}
//             renderItem={({ item }) => (
//               <View style={styles.item}>
//                 <Text style={[styles.itemText, { flex: 1 }]}>{item.source}</Text>
//                 <Text style={[styles.itemText, { flex: 1, textAlign: 'center' }]}>
//                   ₹{item.amount}
//                 </Text>
//                 <View style={[styles.actions, { flex: 0.6 }]}>
//                   <TouchableOpacity onPress={() => handleEdit(item)} style={{ marginRight: 12 }}>
//                     <FontAwesome name="edit" size={20} color="#F39C12" />
//                   </TouchableOpacity>
//                   <TouchableOpacity onPress={() => handleDelete(item.id)}>
//                     <FontAwesome name="trash" size={20} color="#C0392B" />
//                   </TouchableOpacity>
//                 </View>
//               </View>
//             )}
//             ListEmptyComponent={
//               <View style={styles.emptyContainer}><Text>No Incomes yet</Text></View>
//             }
//           />
//         </KeyboardAvoidingView>
//       </SafeAreaView>
//     </LinearGradient>
//   );
// }

// const styles = StyleSheet.create({
//   title: {
//     fontSize: 24,
//     fontWeight: '700',
//     textAlign: 'center',
//     marginBottom: 20,
//     color:'#2C3E50'// '#1f2937',
//   },
//   panel: {
//     backgroundColor: '#298',
//     borderRadius: 12,
//     padding: 16,
//     marginBottom: 24,
//     elevation: 4,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.1,
//     shadowRadius: 3,
//   },
//    input: {
//     height: 48,
//     borderColor: '#FFF',
//     borderWidth: 1,
//     borderRadius: 10,
//     paddingHorizontal: 14,
//     marginBottom: 14,
//     backgroundColor: '#FFF',
//     fontSize: 15,
//     color: '#1f2937',
//   },
//   dateRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     colo:'#FFF',
//   },
//   saveButton: {
//     marginTop: 10,
//     backgroundColor: '#27AE60',//'#2563eb',
//     paddingVertical: 12,
//     borderRadius: 10,
//     alignItems: 'center',
//     elevation: 3,
//   },
//   saveButtonText: {
//     color: '#fff',
//     fontSize: 15,
//     fontWeight: '600',
//   },
//   listHeader: {
//     flexDirection: 'row',
//     backgroundColor:'#298',//'#2563eb',//'#e5e7eb',
//     padding: 10,
//     borderRadius: 10,
//     marginBottom: 8,
//   },
//   headerText: {
//     fontWeight: '600',
//     fontSize: 14,
//     color: '#fff',//'#374151',
//   },
//   item: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#2980B9',//'#7D7D7D',//'#fff',
//     borderRadius: 10,
//     marginBottom: 8,
//     padding: 12,
//     elevation: 2,
//     shadowColor: '#000',
//     shadowOpacity: 0.05,
//     shadowRadius: 2,
//   },
//   itemText: {
//     fontSize: 15,
//     color:'#fff',//'#111827',
//   },
//   actions: {
//     flexDirection: 'row',
//     justifyContent: 'flex-end',
//     alignItems: 'center',
//   },
//   emptyContainer:{
//     flex:1,
//     alignItems:'center',
//     justifyContent:'center',
//     marginTop:20,
//     color:'#7d7d7d',
//   },
//   emptyText:{
// fontSize:16,
// colo:'gray',
// fontStyle:'italic',
//   },
// });






// const style = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor:'#eaf3fc',
//       },
//   scrollViewContent: {
//           flexGrow:1,
//         padding: 20,
//   },
//   // safeContainer: {
//   //   flex: 1,
//   //   padding: 20,
//   // },
//   headerContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: 20,
//   },
//   headerText: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: '#fff',
//      },
    
//      addIncomeText: {
//       fontSize: 20,
//        fontWeight: 'bold',
//     color: '#1976d2',//'rgba(25, 118, 210, 0.8)',
//     textDecorationLine: 'underline',
//     textDecorationStyle: 'black',
//     marginBottom: 12,
//      },

//   panel: {
//     borderRadius: 16,
//     padding: 16,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.1,
//     shadowRadius: 6,
//     elevation: 4,
//     marginBottom: 23,
//     backgroundColor:'#fff',
//   },
//   inputGroup: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 10,
//     fontSize:10,
    
//   },
//   inputIcon: {
//     marginRight: 10,
//     width: 16,
//     textAlign: 'center',
//   },
//   input: {
//   //   flex: 1,
//   //   height: 39,
//   // // borderWidth: 1,
//   //   borderRadius: 10,
//   //   shadowColor:'#000',
//   //   shadowRadius:3,
//   //   //paddingHorizontal: 10,
//     // backgroundColor: 'rgba(255, 255, 255, 0.8)',
//   //color: '#333',
//   // fontSize: 14,
//   backgroundColor:'#f9fafb',
//   borderRadius:12,
//   paddingVertical:5,
//   paddingHorizontal:19,
//   marginBottom:8,
//   borderwith:1,
//   borderColor:'#d1d5db',

//   },

//    actions: {
//      flexDirection: 'row',
//      gap:10,
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
  
//   dateContainer: {
//           flexDirection: 'row',
//     alignItems: 'center',
//     gap: 10,
//     marginBottom:12,
//   }, 
//   buttonContainer: {
//     alignItems: 'center',
//     padding: 4,
//   },
//     saveButton: {
//     backgroundColor: '#27AE60',//'#1e88e5', // Light coral for buttons
//     paddingVertical: 10,
//     paddingHorizontal:19,
//     borderRadius: 10,
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 6 },
//     shadowOpacity: 0.13,
//     shadowRadius: 5,
//     elevation: 3, // Softer button shadow
//   },
//   saveButtonText: {
//     color: '#fff',
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   // saveButtonGradient: {
//   //   flexDirection: 'row',
//   //   alignItems: 'center',
//   //   justifyContent: 'center',
//   //   paddingVertical: 5,
//   //   // backgroundColor: "rgba(25, 118, 210, 0.8)",

//   // },
  
//   listHeaderContainer: {
//     flexDirection: 'row',
// alignItems: 'center',
//     marginBottom: 8,
//     },
//   listHeaderTitle: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: '#fff',
//     marginLeft: 4,
//   },
//   dataPanel: {
//     backgroundColor: '#fff',//'rgba(255, 255, 255, 0.2)',
//     borderRadius: 10,
//     overflow: 'hidden',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 3 },
//     shadowOpacity: 0.1,
//     shadowRadius: 2,
//     elevation: 3,
    
//   },
//   listHeader: {
//     flexDirection: 'row',
//     paddingVertical: 10,
//     paddingHorizontal: 15,
//     backgroundColor:'#1976d2',//'rgba(25, 118, 210, 0.8)',
//    },
//   headerCell: {
//     fontWeight: 'bold',
//     fontSize: 13,
//     color: '#fff',
//   },
//  // flatList: {
//   //   maxHeight: 300,
//   // },
//   item: {
//     flexDirection: 'row',
//     paddingVertical: 12,
//     paddingHorizontal: 15,
//     borderBottomWidth:1,
//     borderBottomColor: 'rgba(25, 118, 210, 0.8)',
    
//   },
//   itemText: {
//     fontSize: 13,
//     alignItems:'center',
//     color: '#333',
//   },
//   kakeiboTypeContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   kakeiboTypeText: {
//     fontSize: 12,
//     color: '#333',
//     marginLeft: 4,
//   },
//   emptyListContainer: {
//     padding: 20,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   emptyListText: {
//     marginTop: 8,
//     color: '#999',
//     fontSize: 13,
//   },
// });


// // const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //     padding: 20,
// //   },
// //   title: {
// //     fontSize: 22,
// //     fontWeight: 'bold',
// //     marginBottom: 20,
// //     color: '#4A4A4A', // Softer dark gray
// //   },
// //   panel: {
// //     backgroundColor: 'rgba(255, 204, 204, 0.7)', // Light pink with transparency
// //     borderRadius: 10,
// //     padding: 20,
// //     marginBottom: 20,
// //     shadowColor: '#000',
// //     shadowOffset: { width: 0, height: 2 },
// //     shadowOpacity: 0.3, // Softer shadow
// //     shadowRadius: 2,
// //     elevation: 3, // Softer elevation
// //   },
// //   input: {
// //     height: 50,
// //     borderColor: 'rgba(153, 153, 153, 0.5)', // Soft light gray border
// //     borderWidth: 1,
// //     borderRadius: 10,
// //     paddingHorizontal: 15,
// //     marginBottom: 20,
// //     backgroundColor: 'rgba(255, 255, 255, 0.8)', // Soft white background
// //     color: '#333333', // Dark gray input text color
// //   },
// //   dateContainer: {
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     marginBottom: 20,
// //   },
// //   dateInput: {
// //     flex: 1,
// //   },
// //   calendarIcon: {
// //     marginLeft: 10,
// //   },
// //   buttonContainer: {
// //     marginTop: 10,
// //   },
// //   saveButton: {
// //     backgroundColor: '#FFA07A', // Light coral for buttons
// //     paddingVertical: 15,
// //     borderRadius: 10,
// //     alignItems: 'center',
// //     shadowColor: '#000',
// //     shadowOffset: { width: 0, height: 2 },
// //     shadowOpacity: 0.3,
// //     shadowRadius: 2,
// //     elevation: 3, // Softer button shadow
// //   },
// //   saveButtonText: {
// //     color: '#fff',
// //     fontSize: 18,
// //     fontWeight: 'bold',
// //   },
// //   dataPanel: {
// //     backgroundColor: 'rgba(255, 204, 204, 0.7)', // Matching soft pink background for data panel
// //     borderRadius: 10,
// //     padding: 10,
// //     shadowColor: '#000',
// //     shadowOffset: { width: 0, height: 2 },
// //     shadowOpacity: 0.3,
// //     shadowRadius: 2,
// //     elevation: 3,
// //   },
// //   listHeader: {
// //     flexDirection: 'row',
// //     paddingVertical: 10,
// //     borderBottomWidth: 1,
// //     borderBottomColor: 'rgba(153, 153, 153, 0.5)', // Softer gray border
// //     backgroundColor: 'rgba(255, 255, 255, 0.8)', // Soft white background
// //     borderRadius: 10,
// //   },
// //   headerText: {
// //     fontWeight: 'bold',
// //     fontSize: 16,
// //     color: '#333333', // Dark gray header text
// //     textAlign: 'center',
// //   },
// //   item: {
// //     flexDirection: 'row',
// //     justifyContent: 'space-between',
// //     alignItems: 'center',
// //     paddingVertical: 10,
// //     borderBottomWidth: 1,
// //     borderBottomColor: 'rgba(153, 153, 153, 0.3)', // Light border for items
// //     backgroundColor: 'rgba(255, 228, 225, 0.7)', // Soft pastel pink for items
// //     borderRadius: 10,
// //     marginBottom: 10,
// //     paddingHorizontal: 10,
// //   },
// //   itemText: {
// //     fontSize: 16,
// //     color: '#333333', // Dark gray text for list items
// //   },
// //   actions: {
// //     flexDirection: 'row',
// //     justifyContent: 'space-between',
// //     alignItems: 'center',
// //   },
// // });
