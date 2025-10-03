// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   TextInput,
//   Text,
//   StyleSheet,
//   Alert,
//   FlatList,
//   TouchableOpacity,
//   Switch,
//   SafeAreaView,
//   KeyboardAvoidingView,
//   Platform,
// } from 'react-native';
// import {
//   insertCategory,
//   getCategories,
//   updateCategory,
//   updateCategoryStatus,
//   handleDelete,
//   isCategoryUsed,
//   deleteCategory
// } from './db';

// import { FontAwesome } from '@expo/vector-icons';
// import { LinearGradient } from 'expo-linear-gradient';

// export default function CategoryScreen() {
//   const [categoryName, setCategoryName] = useState('');
//   const [date, setDate] = useState('');
//   const [categories, setCategories] = useState([]);
//   const [editingId, setEditingId] = useState(null);
//   const [isActive, setIsActive] = useState(true);

//   useEffect(() => {
//     const today = new Date();
//     setDate(today.toISOString().split('T')[0]);
//     fetchCategories();
//   }, []);

//   const fetchCategories = () => getCategories((rows) => setCategories(rows));

//   const handleSave = async () => {
//     if (!categoryName.trim()) {
//       Alert.alert('Validation Error', 'Please enter a category name');
//       return;
//     }


//   //  Check for duplicate category name
//   const existing = categories.find(
//     (cat) =>
//       cat.name.toLowerCase().trim() === categoryName.toLowerCase().trim() &&
//       cat.id !== editingId // allow updating same record
//   );

//   if (existing) {
//     Alert.alert('Duplicate Error', 'This category already exists!');
//     return;
//   }


//     if (editingId !== null) {
//       await updateCategory(editingId, categoryName, date, isActive ? 0 : 0);
//       Alert.alert('Success', 'Category updated successfully');
//       setEditingId(null);
//     } else {
//       await insertCategory(categoryName, date, isActive ? 1 : 0);
//       Alert.alert('Success', 'Category saved successfully');
//     }
//     setCategoryName('');
//     fetchCategories();
//   };

//   const handleEdit = (item) => {
//     setCategoryName(item.name);
//     setDate(item.date);
//     setIsActive(item.active === 1);
//     setEditingId(item.id);
//   };

//   // const handleDelete = async (id) => {
//   //   await deleteCategory(id);
//   //   Alert.alert('Success', 'Category deleted successfully');
//   //   fetchCategories();
//   //     };

//   const handleDelete = async (Id) => {
//   try {
//     const used = await isCategoryUsed(Id);
//     console.log(`Checking if category ID ${Id} is used:`, used);

//     if (used) {
//       Alert.alert("Can't Delete", "This category is used in expenses.");
//       return;
//     }

//     // If not used, delete the category
//     await deleteCategory(Id); // assume this is your delete logic

//     Alert.alert("Success", "Category deleted successfully");
//     fetchCategories(); // refresh list
//   } catch (error) {
//     console.error("Error checking category usage:", error);
//     Alert.alert("Error", "Failed to delete category");
//   }
// };

//   const toggleActive = async (item) => {
//     await updateCategoryStatus(item.id, item.active ? 0 : 1);
//     fetchCategories();
//   };

//   return (
//     <LinearGradient colors={['#f0f4f8', '#e2e8f0']} style={{ flex: 1 }}>
//       <SafeAreaView style={{ flex: 1 }}>
//         <KeyboardAvoidingView
//           style={{ flex: 1, padding: 16 }}
//           behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//         >
//           <Text style={styles.title}>Add Category</Text>

//           {/* Input Panel */}
//           <View style={styles.panel}>
//             <TextInput
//               style={styles.input}
//               value={categoryName}
//               onChangeText={setCategoryName}
//               placeholder="Category Name"
//               placeholderTextColor="#999"
//             />
//             <TextInput
//               style={styles.input}
//               value={date}
//               editable={false}
//               placeholder="Date"
//               placeholderTextColor="#999"
//             />
//             <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
//               <Text style={styles.saveButtonText}>
//                 {editingId !== null ? 'Update Category' : 'Save Category'}
//               </Text>
//             </TouchableOpacity>
//           </View>

//           {/* List Header */}
//           <View style={styles.listHeader}>
//             <Text style={[styles.headerText, { flex: 1 }]}>Name</Text>
//             <Text style={[styles.headerText, { flex: 0.7 }]}>Actions</Text>
//           </View>

//           <FlatList
//             data={categories}
//             keyExtractor={(item) => item.id.toString()}
//             renderItem={({ item }) => (
//               <View style={styles.item}>
//                 <Text style={[styles.itemText, { flex: 1 }]}>{item.name}</Text>
//                 <View style={[styles.actions, { flex: 0.7 }]}>
//                   <TouchableOpacity onPress={() => handleEdit(item)}>
//                     <FontAwesome name="edit" size={20} color="#F39C12" />
//                   </TouchableOpacity>
//                   <TouchableOpacity
//                     onPress={() => handleDelete(item.id)}
//                     style={{ marginLeft: 12 }}
//                    >
//                   <FontAwesome name="trash" size={20} color="#C0392B" />
//                   </TouchableOpacity>
//                   <Switch
//                     style={{ marginLeft: 12,color:'#27AE60' }}
//                     value={item.active === 1}
//                     onValueChange={() => toggleActive(item)}
//                   />
//                 </View>
//               </View>
//             )}
//             contentContainerStyle={{ paddingBottom: 30 }}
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
//     color: '#4B5D67',//'#1f2937',
//   },
//   panel: {
//     backgroundColor:'#F5F3F0',// '#ffffff',
//     borderRadius: 12,
//     padding: 15,
//     marginBottom: 20,
//     elevation: 4,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.1,
//     shadowRadius: 2,
//   },
//   input: {
//     height: 50,
//     borderColor:'#2C2C2C',//'#cbd5e1',
//     borderWidth: 1,
//     borderRadius: 10,
//     paddingHorizontal: 15,
//     marginBottom: 12,
//     backgroundColor: '#fff',
//     fontSize: 15,
//     color:'#1f2937',
//   },
//   saveButton: {
//     backgroundColor: '#3DBE8B',//'#2563eb',
//     paddingVertical: 12,
//     borderRadius: 8,
//     alignItems: 'center',
//     marginTop: 4,
//   },
//   saveButtonText: {
//     color: '#fff',
//     fontSize: 15,
//     fontWeight: '600',
//   },
//   listHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     backgroundColor:'#FFFFFF',//'#2563eb',//'#e5e7eb',
//     borderRadius: 8,
//     padding: 10,
//     marginBottom: 6,
//   },
//   headerText: {
//     fontWeight: '600',
//     fontSize: 14,
//     color:'#2C2C2C',//'#374151',
//   },
//   item: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#fff',
//     borderRadius: 10,
//     marginVertical: 5,
//     padding: 12,
//     elevation: 2,
//     shadowColor: '#000',
//     shadowOpacity: 0.05,
//     shadowRadius: 2,
//   },
//   itemText: {
//     fontSize: 15,
//     color: '#111827',
//   },
//   actions: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'flex-end',
//   },
// });

import React, { useState, useEffect } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  Alert,
  FlatList,
  TouchableOpacity,
  Switch,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {
  insertCategory,
  getCategories,
  updateCategory,
  updateCategoryStatus,
  isCategoryUsed,
  deleteCategory,
} from './db';
import { FontAwesome } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function CategoryScreen() {
  const [categoryName, setCategoryName] = useState('');
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [categories, setCategories] = useState([]);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = () => getCategories((rows) => setCategories(rows));

  const handleSave = async () => {
    if (!categoryName.trim()) {
      Alert.alert('Validation Error', 'Please enter a category name');
      return;
    }

    const existing = categories.find(
      (cat) =>
        cat.name.toLowerCase().trim() === categoryName.toLowerCase().trim() &&
        cat.id !== editingId
    );

    if (existing) {
      Alert.alert('Duplicate Error', 'This category already exists!');
      return;
    }

    const formattedDate = date.toISOString().split('T')[0];

    if (editingId !== null) {
      await updateCategory(editingId, categoryName, formattedDate, 1);
      Alert.alert('Success', 'Category updated successfully!');
      setEditingId(null);
    } else {
      await insertCategory(categoryName, formattedDate, 1);
      Alert.alert('Success', 'Category saved successfully!');
    }

    setCategoryName('');
    fetchCategories();
  };

  const handleEdit = (item) => {
    setCategoryName(item.name);
    setDate(new Date(item.date));
    setEditingId(item.id);
  };
  const handleCancel = () => {
    resetform();
   // setmodalVisible(false);
  }

  const handleDelete = async (Id) => {
    try {
      const used = await isCategoryUsed(Id);
      if (used) {
        Alert.alert("Can't Delete", 'This category is used in expenses.');
        return;
      }
      await deleteCategory(Id);
      Alert.alert('Success', 'Category deleted successfully');
      fetchCategories();
    } catch (error) {
      Alert.alert('Error', 'Failed to delete category');
    }
  };

  const toggleActive = async (item) => {
    await updateCategoryStatus(item.id, item.active ? 0 : 1);
    fetchCategories();
  };
  const resetform = () => {
    setCategoryName('');
    setDate(new Date());
    setEditingId(null);
  };


  const renderCategoryItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={[styles.itemText, { flex: 1 }]}>{item.name}</Text>
      <View style={[styles.actions, { flex: 0.7 }]}>
        <TouchableOpacity onPress={() => handleEdit(item)}>
          <FontAwesome name="edit" size={20} color="#1565C0" />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleDelete(item.id)}
          style={{ marginLeft: 12 }}
        >
          <FontAwesome name="trash" size={20} color="red" />
        </TouchableOpacity>
        <Switch
          style={{ marginLeft: 12 }}
          value={item.active === 1}
          onValueChange={() => toggleActive(item)}
        />
      </View>
    </View>
  );

  return (
    <LinearGradient colors={['#f5f5f5', '#f5f5f5']} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          style={{ flex: 1, padding: 16 }}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <Text style={styles.header}>Category Manager</Text>

          <View style={styles.panel}>
            <TextInput
              style={styles.input}
              value={categoryName}
              onChangeText={setCategoryName}
              placeholder="Category Name"
            />

            <View style={styles.dateContainer}>
              <TextInput
                style={[styles.input, { flex: 1 }]}
                value={date.toDateString()}
                editable={false}
              />
              <TouchableOpacity onPress={() => setShowDatePicker(true)}>
                <FontAwesome name="calendar" size={24} color="#1565C0" style={{ marginLeft: 8 }} />
              </TouchableOpacity>
            </View>

            {showDatePicker && (
              <DateTimePicker
                value={date}
                mode="date"
                display="spinner"
                onChange={(event, selectedDate) => {
                  setShowDatePicker(false);
                  if (selectedDate) setDate(selectedDate);
                }}
              />
            )}

          <View> 
             <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveButtonText}>
                {editingId !== null ? 'Update Category' : 'Save Category'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cancelButton} onPress={() =>handleCancel()}>
                            <Text style={styles.cancelButtonText}>Cancel</Text>
                          </TouchableOpacity>
                          </View>
          </View>
         

          <View style={styles.listHeader}>
            <Text style={[styles.headerText, { flex: 1 }]}>Name</Text>
            <Text style={[styles.headerText, { flex: 0.7 }]}>Actions</Text>
          </View>

          <FlatList
            data={categories}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderCategoryItem}
            contentContainerStyle={styles.listContainer}
            ListFooterComponent={() =>
              categories.length === 0 ? (
                <View style={styles.emptyContainer}>
                  <Text style={styles.emptyText}>No categories yet</Text>
                </View>
              ) : null
            }
          />
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
  panel: { backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 16 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 10, padding: 12, marginVertical: 8 },
  cancelButton: { padding: 12, borderRadius: 10, marginTop: 8, backgroundColor: '#ccc' },
  cancelButtonText: { textAlign: 'center', color: '#333' },
  saveButton: { backgroundColor: '#1565C0', padding: 13, borderRadius: 10, marginTop: 12 },
  saveButtonText: { color: '#fff', fontSize: 13, textAlign: 'center' },
  dateContainer: { flexDirection: 'row', alignItems: 'center' },
  listHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  headerText: { fontWeight: '600', fontSize: 14, color: '#333' },
  listContainer: { paddingBottom: 80 },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 7,
    paddingHorizontal: 13,
    backgroundColor: '#fff',
    borderRadius: 10,
    marginVertical: 4,
    elevation: 2,
  },
  itemText: { fontSize: 13, fontWeight: 'bold', color: '#333' },
  actions: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  emptyContainer: { alignItems: 'center', justifyContent: 'center', padding: 20 },
  emptyText: { fontSize: 14, color: '#777', fontStyle: 'italic' },
});

