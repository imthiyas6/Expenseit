// import React, { useState, useEffect } from 'react';
// import { View, Text, Button, StyleSheet, Alert, FlatList, SafeAreaView, TouchableOpacity } from 'react-native';
// import DateTimePicker from '@react-native-community/datetimepicker';
// import RadioButtonGroup from 'react-native-radio-buttons-group';
// import { generateExpenseReport, getCurrentMonthExpenses } from './db'; // Adjust the path as needed

// export default function ReportScreen() {
//   const [selectedOption, setSelectedOption] = useState('lastMonth');
//   const [fromDate, setFromDate] = useState(new Date());
//   const [toDate, setToDate] = useState(new Date());
//   const [showFromDatePicker, setShowFromDatePicker] = useState(false);
//   const [showToDatePicker, setShowToDatePicker] = useState(false);
//   const [currentMonthData, setCurrentMonthData] = useState({ cumulativeAmount: 0, categoryWiseExpenses: [] });

//   const options = [
//     { id: 'lastMonth', label: 'Last One Month', value: 'lastMonth' },
//     { id: 'last180Days', label: 'Last 180 Days', value: 'last180Days' },
//     { id: 'custom', label: 'Custom Date Range', value: 'custom' },
//   ];

//   useEffect(() => {
//     fetchCurrentMonthExpenses();
//   }, []);

//   const fetchCurrentMonthExpenses = async () => {
//     try {
//       const data = await getCurrentMonthExpenses();
//       setCurrentMonthData(data);
//     } catch (error) {
//       console.error('Error fetching current month expenses:', error);
//       Alert.alert('Error', 'Failed to fetch current month expenses.');
//     }
//   };
// const handleSearch = async () => {
//   try {
//     const pdfUri = await generateExpenseReport(selectedOption, fromDate, toDate);
//     Alert.alert('Success', `Report saved! Path:\n${pdfUri}`);
//   } catch (error) {
//     Alert.alert('Error', 'Failed to generate expense report.');
//   }
// };



//   const renderHeader = () => (
//     <View style={styles.headerContainer}>
//       <Text style={styles.label}>Select Date Range:</Text>
//       <View style={styles.radioContainer}>
//         <View style={styles.radioButtonLeft}>
//           <RadioButtonGroup
//             radioButtons={options.filter(option => option.id === 'lastMonth')}
//             onPress={(selectedId) => setSelectedOption(selectedId)}
//             selectedId={selectedOption}
//             layout="column"
//           />
//         </View>
//         <View style={styles.radioButtonRight}>
//           <RadioButtonGroup
//             radioButtons={options.filter(option => option.id === 'last180Days')}
//             onPress={(selectedId) => setSelectedOption(selectedId)}
//             selectedId={selectedOption}
//             layout="column"
//           />
//         </View>
//       </View>

//       <View style={styles.customDateRange}>
//         <RadioButtonGroup
//           radioButtons={options.filter(option => option.id === 'custom')}
//           onPress={(selectedId) => setSelectedOption(selectedId)}
//           selectedId={selectedOption}
//           layout="column"
//         />
//       </View>

//       {selectedOption === 'custom' && (
//         <View style={styles.datePickerContainer}>
//           <View style={styles.datePicker}>
//             <Button title={`From: ${fromDate.toDateString()}`} onPress={() => setShowFromDatePicker(true)} />
//             {showFromDatePicker && (
//               <DateTimePicker
//                 value={fromDate}
//                 mode="date"
//                 display="default"
//                 onChange={(event, selectedDate) => {
//                   setShowFromDatePicker(false);
//                   if (selectedDate) setFromDate(selectedDate);
//                 }}
//               />
//             )}
//           </View>
//           <View style={styles.datePicker}>
//             <Button title={`To: ${toDate.toDateString()}`} onPress={() => setShowToDatePicker(true)} />
//             {showToDatePicker && (
//               <DateTimePicker
//                 value={toDate}
//                 mode="date"
//                 display="default"
//                 onChange={(event, selectedDate) => {
//                   setShowToDatePicker(false);
//                   if (selectedDate) setToDate(selectedDate);
//                 }}
//               />
//             )}
//           </View>
//         </View>
//       )}
//       <TouchableOpacity style={styles.saveButton} onPress={handleSearch}>
//         <Text style={styles.saveButtonText}>Search</Text>
//       </TouchableOpacity>

//       <View style={styles.summaryContainer}>
//         <Text style={styles.month}>{new Date().toLocaleString('default', { month: 'long' })} {new Date().getFullYear()}</Text>
//         <Text style={styles.totalAmount}>₹{currentMonthData.cumulativeAmount.toFixed(2)}</Text>
//       </View>
//     </View>
//   );

//   const renderCategoryWiseItem = ({ item }) => (
//     <View style={styles.item}>
//       <Text style={styles.itemText}>{item.category}</Text>
//       <Text style={styles.itemText}>₹{item.amountSpent.toFixed(2)}</Text>
//     </View>
//   );

//   return (
//     <SafeAreaView style={styles.container}>
//       <FlatList
//         ListHeaderComponent={renderHeader}
//         data={currentMonthData.categoryWiseExpenses}
//         renderItem={renderCategoryWiseItem}
//         keyExtractor={item => item.category}
//       />
//     </SafeAreaView>
//   );
// }

// // const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //     padding: 20,
// //     backgroundColor: '#f8f9fa',
// //   },
// //   headerContainer: {
// //     marginBottom: 20,
// //   },
// //   label: {
// //     marginVertical: 8,
// //     fontSize: 16,
// //     color: '#4A4A4A',
// //   },
// //   radioContainer: {
// //     flexDirection: 'row',
// //     justifyContent: 'space-between',
// //     marginBottom: 20,
// //   },
// //   radioButtonLeft: {
// //     alignItems: 'flex-start',
// //     flex: 1,
// //   },
// //   radioButtonRight: {
// //     alignItems: 'flex-end',
// //     flex: 1,
// //   },
// //   customDateRange: {
// //     marginTop: 20,
// //     marginBottom: 20,
// //     alignItems: 'center',
// //   },
// //   datePickerContainer: {
// //     flexDirection: 'row',
// //     justifyContent: 'space-between',
// //     marginBottom: 20,
// //   },
// //   datePicker: {
// //     flex: 1,
// //     alignItems: 'center',
// //   },
// //   saveButton: {
// //     backgroundColor: '#ffbf00',
// //     paddingVertical: 15,
// //     borderRadius: 10,
// //     alignItems: 'center',
// //     marginBottom: 20,
// //   },
// //   saveButtonText: {
// //     color: '#fff',
// //     fontSize: 18,
// //     fontWeight: 'bold',
// //   },
// //   summaryContainer: {
// //     flexDirection: 'row',
// //     justifyContent: 'space-between',
// //     marginVertical: 20,
// //     padding: 10,
// //     backgroundColor: '#e8e8e8',
// //     borderRadius: 8,
// //   },
// //   month: {
// //     fontSize: 18,
// //     fontWeight: 'bold',
// //   },
// //   totalAmount: {
// //     fontSize: 18,
// //     fontWeight: 'bold',
// //   },
// //   item: {
// //     flexDirection: 'row',
// //     justifyContent: 'space-between',
// //     padding: 10,
// //     borderBottomWidth: 1,
// //     borderBottomColor: '#ccc',
// //   },
// //   itemText: {
// //     fontSize: 16,
// //     color: '#333',
// //   },
// // });
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 24,
//     backgroundColor: '#eef3f8', // Soft sky-gray pastel
//   },

//   headerContainer: {
//     marginBottom: 28,
//   },

//   label: {
//     marginBottom: 10,
//     fontSize: 18,
//     fontWeight: '600',
//     color: '#1e293b', // Deep slate
//     letterSpacing: 0.4,
//   },

//   radioContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 28,
//   },

//   radioButtonLeft: {
//     flex: 1,
//     alignItems: 'flex-start',
//   },

//   radioButtonRight: {
//     flex: 1,
//     alignItems: 'flex-end',
//   },

//   customDateRange: {
//     marginTop: 30,
//     marginBottom: 30,
//     alignItems: 'center',
//   },

//   datePickerContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 24,
//     paddingHorizontal: 4,
//   },

//   datePicker: {
//     flex: 1,
//     alignItems: 'center',
//     paddingVertical: 10,
//     backgroundColor: '#ffffff',
//     borderRadius: 12,
//     marginHorizontal: 6,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 3 },
//     shadowOpacity: 0.05,
//     shadowRadius: 6,
//     elevation: 2,
//   },

//   saveButton: {
//     backgroundColor: '#3b82f6', // Cool rich blue
//     paddingVertical: 16,
//     borderRadius: 14,
//     alignItems: 'center',
//     marginBottom: 28,
//     shadowColor: '#3b82f6',
//     shadowOffset: { width: 0, height: 5 },
//     shadowOpacity: 0.25,
//     shadowRadius: 8,
//     elevation: 4,
//   },

//   saveButtonText: {
//     color: '#ffffff',
//     fontSize: 17,
//     fontWeight: '700',
//     letterSpacing: 0.6,
//   },

//   summaryContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     backgroundColor: '#ffffff',
//     borderRadius: 14,
//     padding: 18,
//     marginVertical: 24,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.05,
//     shadowRadius: 8,
//     elevation: 3,
//   },

//   month: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: '#111827',
//   },

//   totalAmount: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: '#16a34a', // Green for positive totals
//   },

//   item: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     backgroundColor: '#ffffff',
//     paddingVertical: 16,
//     paddingHorizontal: 18,
//     borderRadius: 12,
//     marginBottom: 14,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.05,
//     shadowRadius: 5,
//     elevation: 3,
//   },

//   itemText: {
//     fontSize: 16,
//     color: '#334155', // Dark slate
//     fontWeight: '500',
//   },
// });

import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, Alert, FlatList, SafeAreaView, TouchableOpacity } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import RadioButtonGroup from 'react-native-radio-buttons-group';
import { generateExpenseReport, getCurrentMonthExpenses } from './db'; // Adjust the path as needed

export default function ReportScreen() {
  const [selectedOption, setSelectedOption] = useState('lastMonth');
  const [fromDate, setFromDate] = useState(new Date());
  const [toDate, setToDate] = useState(new Date());
  const [showFromDatePicker, setShowFromDatePicker] = useState(false);
  const [showToDatePicker, setShowToDatePicker] = useState(false);
  const [currentMonthData, setCurrentMonthData] = useState({ cumulativeAmount: 0, categoryWiseExpenses: [] });

  const options = [
    { id: 'lastMonth', label: 'Last One Month', value: 'lastMonth' },
    { id: 'last180Days', label: 'Last 180 Days', value: 'last180Days' },
    { id: 'custom', label: 'Custom Date Range', value: 'custom' },
  ];

  useEffect(() => {
    fetchCurrentMonthExpenses();
  }, []);

  const fetchCurrentMonthExpenses = async () => {
    try {
      const data = await getCurrentMonthExpenses();
      setCurrentMonthData(data);
    } catch (error) {
      console.error('Error fetching current month expenses:', error);
      Alert.alert('Error', 'Failed to fetch current month expenses.');
    }
  };
const handleSearch = async () => {
  try {
    const pdfUri = await generateExpenseReport(selectedOption, fromDate, toDate);
    Alert.alert('Success', `Report saved! Path:\n${pdfUri}`);
  } catch (error) {
    Alert.alert('Error', 'Failed to generate expense report.');
  }
};



  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <Text style={styles.label}>Select Date Range:</Text>
      <View style={styles.radioContainer}>
        <View style={styles.radioButtonLeft}>
          <RadioButtonGroup
            radioButtons={options.filter(option => option.id === 'lastMonth')}
            onPress={(selectedId) => setSelectedOption(selectedId)}
            selectedId={selectedOption}
            layout="column"
          />
        </View>
        <View style={styles.radioButtonRight}>
          <RadioButtonGroup
            radioButtons={options.filter(option => option.id === 'last180Days')}
            onPress={(selectedId) => setSelectedOption(selectedId)}
            selectedId={selectedOption}
            layout="column"
          />
        </View>
      </View>

      <View style={styles.customDateRange}>
        <RadioButtonGroup
          radioButtons={options.filter(option => option.id === 'custom')}
          onPress={(selectedId) => setSelectedOption(selectedId)}
          selectedId={selectedOption}
          layout="column"
        />
      </View>

      {selectedOption === 'custom' && (
        <View style={styles.datePickerContainer}>
          <View style={styles.datePicker}>
            <Button title={`From: ${fromDate.toDateString()}`} onPress={() => setShowFromDatePicker(true)} />
            {showFromDatePicker && (
              <DateTimePicker
                value={fromDate}
                mode="date"
                display="default"
                onChange={(event, selectedDate) => {
                  setShowFromDatePicker(false);
                  if (selectedDate) setFromDate(selectedDate);
                }}
              />
            )}
          </View>
          <View style={styles.datePicker}>
            <Button title={`To: ${toDate.toDateString()}`} onPress={() => setShowToDatePicker(true)} />
            {showToDatePicker && (
              <DateTimePicker
                value={toDate}
                mode="date"
                display="default"
                onChange={(event, selectedDate) => {
                  setShowToDatePicker(false);
                  if (selectedDate) setToDate(selectedDate);
                }}
              />
            )}
          </View>
        </View>
      )}
      <TouchableOpacity style={styles.saveButton} onPress={handleSearch}>
        <Text style={styles.saveButtonText}>Search</Text>
      </TouchableOpacity>

      <View style={styles.summaryContainer}>
        <Text style={styles.month}>{new Date().toLocaleString('default', { month: 'long' })} {new Date().getFullYear()}</Text>
        <Text style={styles.totalAmount}>₹{currentMonthData.cumulativeAmount.toFixed(2)}</Text>
      </View>
    </View>
  );

  const renderCategoryWiseItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.itemText}>{item.category}</Text>
      <Text style={styles.itemText}>₹{item.amountSpent.toFixed(2)}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        ListHeaderComponent={renderHeader}
        data={currentMonthData.categoryWiseExpenses}
        renderItem={renderCategoryWiseItem}
        keyExtractor={item => item.category}
      />
    </SafeAreaView>
  );
}

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 20,
//     backgroundColor: '#f8f9fa',
//   },
//   headerContainer: {
//     marginBottom: 20,
//   },
//   label: {
//     marginVertical: 8,
//     fontSize: 16,
//     color: '#4A4A4A',
//   },
//   radioContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 20,
//   },
//   radioButtonLeft: {
//     alignItems: 'flex-start',
//     flex: 1,
//   },
//   radioButtonRight: {
//     alignItems: 'flex-end',
//     flex: 1,
//   },
//   customDateRange: {
//     marginTop: 20,
//     marginBottom: 20,
//     alignItems: 'center',
//   },
//   datePickerContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 20,
//   },
//   datePicker: {
//     flex: 1,
//     alignItems: 'center',
//   },
//   saveButton: {
//     backgroundColor: '#ffbf00',
//     paddingVertical: 15,
//     borderRadius: 10,
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   saveButtonText: {
//     color: '#fff',
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   summaryContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginVertical: 20,
//     padding: 10,
//     backgroundColor: '#e8e8e8',
//     borderRadius: 8,
//   },
//   month: {
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   totalAmount: {
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   item: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     padding: 10,
//     borderBottomWidth: 1,
//     borderBottomColor: '#ccc',
//   },
//   itemText: {
//     fontSize: 16,
//     color: '#333',
//   },
// });
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#eef3f8', // Soft sky-gray pastel
  },

  headerContainer: {
    marginBottom: 28,
  },

  label: {
    marginBottom: 10,
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b', // Deep slate
    letterSpacing: 0.4,
  },

  radioContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 28,
  },

  radioButtonLeft: {
    flex: 1,
    alignItems: 'flex-start',
  },

  radioButtonRight: {
    flex: 1,
    alignItems: 'flex-end',
  },

  customDateRange: {
    marginTop: 30,
    marginBottom: 30,
    alignItems: 'center',
  },

  datePickerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    paddingHorizontal: 4,
  },

  datePicker: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginHorizontal: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },

  saveButton: {
    backgroundColor: '#3b82f6', // Cool rich blue
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 28,
    shadowColor: '#3b82f6',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },

  saveButtonText: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.6,
  },

  summaryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 18,
    marginVertical: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },

  month: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },

  totalAmount: {
    fontSize: 18,
    fontWeight: '600',
    color: '#16a34a', // Green for positive totals
  },

  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    paddingVertical: 16,
    paddingHorizontal: 18,
    borderRadius: 12,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 3,
  },

  itemText: {
    fontSize: 16,
    color: '#334155', // Dark slate
    fontWeight: '500',
  },
});
