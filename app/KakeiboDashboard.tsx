// import React, { useState, useEffect, useCallback } from 'react';
// import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView } from 'react-native';
// import { getIncomes, getExpenses, } from './db';
// import { useFocusEffect } from 'expo-router';
// import { PieChart } from 'react-native-chart-kit';
// import { Dimensions } from 'react-native';
// import { G, Text as SVGText } from 'react-native-svg';
// //import { CALLBACK_TYPE } from 'react-native-gesture-handler/lib/typescript/handlers/gestures/gesture';
// import { useNavigation } from '@react-navigation/native';
// //import { FontAwesome } from '@expo/vector-icons';
// import { Ionicons } from '@expo/vector-icons';


// export default function Kakeibo() {
//   const navigation = useNavigation();
//   const [totalIncome, setTotalIncome] = useState(0);
//   const [totalExpenses, setTotalExpenses] = useState(0);
//   const [netSavings, setNetSavings] = useState(0);
//   const [expensesByCategory, setExpensesByCategory] = useState([]);
//   const [expensesByKakeibo, setExpensesByKakeibo] = useState([]);
//   const [incomes, setIncomes] = useState([]);

//   const fixedColors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40'];

//   useFocusEffect(
//     useCallback(() => {
//       fetchFinancialData();
//     }, [])
//   );

//   // const fetchFinancialData = async () => {
//   //   await fetchIncomes();
//   //   await fetchExpenses();
//   // };
//   const fetchFinancialData = async () => {
//     const income = await fetchIncomes();
//     const expenses = await fetchExpenses();
//     calculateNetSavings(income, expenses);
//   };


//   const fetchIncomes = () => {
//     return new Promise((resolve) => {
//       getIncomes((fetchedIncomes) => {
//         const incomeSum = fetchedIncomes.reduce((sum, income) => sum + income.amount, 0);
//         setIncomes(fetchedIncomes);
//         setTotalIncome(incomeSum);
//         resolve(incomeSum); // return the value
//       });
//     });
//   };


//   const fetchExpenses = () => {
//     return new Promise((resolve) => {
//       getExpenses((fetchedExpenses) => {
//         const expenseSum = fetchedExpenses.reduce((sum, expense) => sum + expense.amount_spent, 0);

//         const groupedExpenses = fetchedExpenses.reduce((acc, expense) => {
//           acc[expense.category_id] = (acc[expense.category_id] || 0) + expense.amount_spent;
//           return acc;
//         }, {});
//         setExpensesByCategory(Object.entries(groupedExpenses));

//         const groupedKakeiboExpenses = fetchedExpenses.reduce((acc, expense) => {
//           acc[expense.kakeibo_type] = (acc[expense.kakeibo_type] || 0) + expense.amount_spent;
//           return acc;
//         }, {});
//         setExpensesByKakeibo(Object.entries(groupedKakeiboExpenses));

//         setTotalExpenses(expenseSum);
//         resolve(expenseSum); // return the value
//       });
//     });
//   };


//   const calculateNetSavings = (income, expenses) => {
//     const savings = income - expenses;
//     setNetSavings(savings);
//   };

//   const renderExpensePieChart = () => {
//     if (!expensesByCategory || expensesByCategory.length === 0) return null;

//     const pieData = expensesByCategory
//       .filter(item => item && item[1] != null) // skip undefined or null values
//       .map((item, index) => ({
//         name: item[0] || 'Unknown',
//         population: item[1] || 0,
//         color: fixedColors[index % fixedColors.length] || '#888',
//         legendFontColor: '#333',
//         legendFontSize: 14,
//       }));

//     if (!pieData.length) return null;

//     return (
//       <View style={styles.chartCard}>
//         <PieChart
//           style={{ height: 200 }}
//           data={pieData}
//           innerRadius={20}
//           outerRadius={80}
//           labelRadius={100}
//           padAngle={0.05}
//         />
//         <View style={styles.labelsContainer}>
//           {pieData.map((item, index) => (
//             <View key={index} style={styles.labelRow}>
//               <View
//                 style={[styles.labelColorBox, { backgroundColor: item.color || '#888' }]}
//               />
//               <Text style={styles.labelText}>
//                 {item.name}: {(item.population || 0).toFixed(2)}
//               </Text>
//             </View>
//           ))}
//         </View>
//       </View>
//     );
//   };

//   const renderIncomePieChart = () => {
//     if (!incomes || incomes.length === 0) return null;

//     const incomeData = incomes
//       .filter(item => item && item.amount != null)
//       .map((item, index) => ({
//         name: item.source || 'Unknown',
//         population: item.amount || 0,
//         color: fixedColors[index % fixedColors.length] || '#888',
//         legendFontColor: '#333',
//         legendFontSize: 14,
//       }));

//     if (!incomeData.length) return null;

//     return (
//       <View style={styles.chartCard}>
//         <PieChart
//           style={{ height: 200 }}
//           data={incomeData}
//           innerRadius={20}
//           outerRadius={80}
//           labelRadius={100}
//           padAngle={0.05}
//         />
//         <View style={styles.labelsContainer}>
//           {incomeData.map((item, index) => (
//             <View key={index} style={styles.labelRow}>
//               <View style={[styles.labelColorBox, { backgroundColor: item.color || '#888' }]} />
//               <Text style={styles.labelText}>
//                 {item.name}: {(item.population || 0).toFixed(2)}
//               </Text>
//             </View>
//           ))}
//         </View>
//       </View>
//     );
//   };


//   const renderKakeiboPieChart = () => {
//     if (!expensesByKakeibo || expensesByKakeibo.length === 0) return null;

//     const kakeiboData = expensesByKakeibo
//       .filter(item => item && item[1] != null)
//       .map((item, index) => ({
//         name: item[0] || 'Unknown',
//         population: item[1] || 0,
//         color: fixedColors[index % fixedColors.length] || '#888',
//         legendFontColor: '#333',
//         legendFontSize: 14,
//       }));

//     if (!kakeiboData.length) return null;

//     return (
//       <View style={styles.chartCard}>
//         <PieChart
//           style={{ height: 200 }}
//           data={kakeiboData}
//           innerRadius={20}
//           outerRadius={80}
//           labelRadius={100}
//           padAngle={0.05}
//         />
//         <View style={styles.labelsContainer}>
//           {kakeiboData.map((item, index) => (
//             <View key={index} style={styles.labelRow}>
//               <View style={[styles.labelColorBox, { backgroundColor: item.color || '#888' }]} />
//               <Text style={styles.labelText}>
//                 {item.name}: {(item.population || 0).toFixed(2)}
//               </Text>
//             </View>
//           ))}
//         </View>
//       </View>
//     );
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       <FlatList ListHeaderComponent={
//         <>



//           <View style={styles.drawerButtonContainer}>
//             <TouchableOpacity onPress={() => navigation.openDrawer()}>
//               <Ionicons name="menu" size={28} color="#333" />
//             </TouchableOpacity>
//           </View>

//           <Text style={styles.header}>Kakeibo Dashboard</Text>
//           <View style={styles.card}>
//             <View style={styles.cardRow}>
//               <Text style={styles.cardText}>Total Income:</Text>
//               <Text style={styles.cardTextRight}>${(totalIncome || 0).toFixed(2)}</Text>
//             </View>
//             <View style={styles.cardRow}>
//               <Text style={styles.cardText}>Total Expenses:</Text>
//               <Text style={styles.cardTextRight}>${(totalExpenses || 0).toFixed(2)}</Text>
//             </View>
//             <View style={styles.cardRow}>
//               <Text style={[styles.cardText, { color: netSavings >= 2 ? 'green' : 'red' }]}>
//                 Net Savings:
//               </Text>
//               <Text style={styles.cardTextRight}>${netSavings.toFixed(2)}</Text>
//             </View>
//             <View style={styles.cardRow}>
//               <Text style={styles.cardText}>Remaining Budget:</Text>
//               <Text style={styles.cardTextRight}>${netSavings > 0 ? netSavings.toFixed(2) : '0.00'}</Text>
//             </View>
//           </View>
//           <View style={styles.buttonContainer}>
//             <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('ExpenseScreen')}>
//               <Text style={styles.buttonText}>Add Expense</Text>
//             </TouchableOpacity>
//             <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('IncomeScreen')}>
//               <Text style={styles.buttonText}>Add Income</Text>
//             </TouchableOpacity>
//           </View>
//           <View style={styles.expensecard}>
//             <Text style={styles.subHeader}>Recent Expenses</Text>
//             <FlatList
//               data={expensesByCategory}
//               renderItem={({ item }) => (
//                 <View style={styles.listItem}>
//                   <Text style={styles.itemText}>{item[0]}</Text>
//                   <Text style={styles.itemTextRight}>{(item[1] || 0).toFixed(2)}</Text>
//                 </View>
//               )}
//               keyExtractor={(item) => item[0]}
//             />
//             <Text style={styles.totalTextRight}>Total: ${(totalExpenses || 0).toFixed(2)}</Text>
//           </View>
//         </>
//       }
//         ListFooterComponent={
//           <>
//             <View style={styles.incomecard}>
//               <Text style={styles.subHeader}>Recent Income</Text>
//               <FlatList
//                 data={incomes}
//                 renderItem={({ item }) => (
//                   <View style={styles.listItem}>
//                     <Text style={styles.itemText}>{item.source}</Text>
//                     <Text style={styles.itemTextRight}>{(item.amount || 0).toFixed(2)}</Text>
//                   </View>
//                 )}
//                 keyExtractor={(item) => item.id.toString()}
//               />
//               <Text style={styles.totalTextRight}>Total: ${(totalIncome || 0).toFixed(2)}</Text>
//             </View>

//             <Text style={styles.subHeader}>Expense Breakdown</Text>
//             {renderExpensePieChart()}

//             <Text style={styles.Headerincome}>Income Breakdown</Text>
//             {renderIncomePieChart()}

//             <Text style={styles.Headerkakeibo}>Kakeibo Type Breakdown</Text>
//             {renderKakeiboPieChart()}
//           </>
//         }
//       />
//     </SafeAreaView>
//   );
// }
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 20,
//     backgroundColor: '#f0f2f5', // Neutral light gray background
//   },
//   header: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     marginBottom: 24,
//     textAlign: 'center',
//     color: '#1e1e1e',
//   },
//   card: {
//     backgroundColor: '#ffffff',
//     borderRadius: 12,
//     padding: 20,
//     marginBottom: 20,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   cardRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 10,

//   },
//   expensecard: {
//     backgroundColor: '#fff', // Subtle coral red tint
//     borderRadius: 12,
//     padding: 20,
//     marginBottom: 20,
//     elevation: 3,
//   },
//   incomecard: {
//     backgroundColor: '#fff', // Subtle teal green tint
//     borderRadius: 12,
//     padding: 20,
//     marginBottom: 20,
//     elevation: 3,
//   },
//   cardText: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#333',
//   },
//   cardTextRight: {
//     fontSize: 16,
//     fontWeight: '600',
//     textAlign: 'right',
//     color: '#333',
//   },
//   totalTextRight: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     textAlign: 'right',
//     marginTop: 10,
//     color: '#222',
//   },

//   buttonContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     marginBottom: 20,
//   },
//   button: {
//     backgroundColor: '#007bff', // Modern blue
//     paddingVertical: 12,
//     paddingHorizontal: 20,
//     borderRadius: 8,
//   },
//   buttonText: {
//     color: '#ffffff',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   subHeader: {
//     fontSize: 16,
//     fontWeight: '700',
//     marginVertical: 4,
//     color: '#222',
//   },
//   Headerincome: {
//     fontSize: 16,
//     fontWeight: '700',
//     marginVertical: 10,
//     color: '#2c3e50',
//   },
//   Headerkakeibo: {
//     fontSize: 16,
//     fontWeight: '700',
//     marginVertical: 10,
//     color: '#2c3e50',
//   },
//   listItem: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     paddingVertical: 15,
//     borderBottomWidth: 1,
//     borderBottomColor: '#e0e0e0',
//   },
//   itemText: {
//     fontSize: 16,
//     color: '#444',
//   },
//   itemTextRight: {
//     fontSize: 16,
//     color: '#444',
//     textAlign: 'right',
//   },
//   chartContainer: {
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginVertical: 20,
//     backgroundColor: 'lightgray',
//     borderRadius: 12,
//     padding: 16,
//     elevation: 3,
//   },
//   chartCard: {
//     backgroundColor: '#F9FAFB',
//     borderRadius: 12,
//     padding: 20,
//     marginBottom: 20,
//     elevation: 3,
//   },
//   labelsContainer: {
//     marginTop: 10,
//   },
//   labelRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 6,
//   },
//   labelColorBox: {
//     width: 14,
//     height: 14,
//     marginRight: 8,
//     borderRadius: 3,
//   },
//   labelText: {
//     fontSize: 14,
//     color: '#333',
//   },
// });

// // const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //     padding: 20,
// //     backgroundColor: '#f7f9fc', // Clean light blue-gray background
// //   },

// //   header: {
// //     fontSize: 28,
// //     fontWeight: 'bold',
// //     color: '#1e1e1e',
// //     textAlign: 'center',
// //     marginBottom: 24,
// //   },

// //   card: {
// //     backgroundColor: '#ffffff',
// //     borderRadius: 14,
// //     padding: 20,
// //     marginBottom: 20,
// //     shadowColor: '#000',
// //     shadowOffset: { width: 0, height: 2 },
// //     shadowOpacity: 0.06,
// //     shadowRadius: 6,
// //     elevation: 3,
// //   },

// //   expensecard: {
// //     backgroundColor: '#fff5f5', // Soft pink/red
// //     borderRadius: 14,
// //     padding: 20,
// //     marginBottom: 20,
// //     elevation: 2,
// //   },

// //   incomecard: {
// //     backgroundColor: '#f0fff4', // Soft mint green
// //     borderRadius: 14,
// //     padding: 20,
// //     marginBottom: 20,
// //     elevation: 2,
// //   },

// //   cardRow: {
// //     flexDirection: 'row',
// //     justifyContent: 'space-between',
// //     marginBottom: 12,
// //   },

// //   cardText: {
// //     fontSize: 18,
// //     fontWeight: '600',
// //     color: '#374151',
// //   },

// //   cardTextRight: {
// //     fontSize: 18,
// //     fontWeight: '600',
// //     color: '#374151',
// //     textAlign: 'right',
// //   },

// //   totalTextRight: {
// //     fontSize: 20,
// //     fontWeight: 'bold',
// //     color: '#1f2937',
// //     textAlign: 'right',
// //     marginTop: 10,
// //   },

// //   buttonContainer: {
// //     flexDirection: 'row',
// //     justifyContent: 'space-between',
// //     marginBottom: 24,
// //   },

// //   button: {
// //     backgroundColor: '#3b82f6', // Strong clean blue
// //     paddingVertical: 12,
// //     paddingHorizontal: 24,
// //     borderRadius: 10,
// //     shadowColor: '#3b82f6',
// //     shadowOffset: { width: 0, height: 4 },
// //     shadowOpacity: 0.15,
// //     shadowRadius: 4,
// //     elevation: 3,
// //   },

// //   buttonText: {
// //     color: '#fff',
// //     fontSize: 16,
// //     fontWeight: '600',
// //   },

// //   subHeader: {
// //     fontSize: 20,
// //     fontWeight: '700',
// //     marginVertical: 14,
// //     color: '#1f2937',
// //   },

// //   Headerincome: {
// //     fontSize: 20,
// //     fontWeight: '700',
// //     marginVertical: 12,
// //     color: '#14532d', // Dark green
// //   },

// //   Headerkakeibo: {
// //     fontSize: 20,
// //     fontWeight: '700',
// //     marginVertical: 12,
// //     color: '#0f172a', // Deep navy
// //   },

// //   listItem: {
// //     flexDirection: 'row',
// //     justifyContent: 'space-between',
// //     paddingVertical: 14,
// //     paddingHorizontal: 12,
// //     backgroundColor: '#ffffff',
// //     borderRadius: 10,
// //     marginBottom: 10,
// //     shadowColor: '#000',
// //     shadowOffset: { width: 0, height: 1 },
// //     shadowOpacity: 0.05,
// //     shadowRadius: 3,
// //     elevation: 2,
// //   },

// //   itemText: {
// //     fontSize: 16,
// //     color: '#374151',
// //     flex: 1,
// //   },

// //   itemTextRight: {
// //     fontSize: 16,
// //     color: '#374151',
// //     textAlign: 'right',
// //     flex: 1,
// //   },

// //   chartContainer: {
// //     backgroundColor: '#ffffff',
// //     borderRadius: 16,
// //     padding: 20,
// //     marginVertical: 20,
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //     shadowColor: '#000',
// //     shadowOffset: { width: 0, height: 2 },
// //     shadowOpacity: 0.06,
// //     shadowRadius: 4,
// //     elevation: 3,
// //   },

// //   chartCard: {
// //     backgroundColor: '#f1f5f9',
// //     borderRadius: 14,
// //     padding: 20,
// //     marginBottom: 20,
// //     elevation: 3,
// //   },

// //   labelsContainer: {
// //     marginTop: 12,
// //   },

// //   labelRow: {
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     marginBottom: 6,
// //   },

// //   labelColorBox: {
// //     width: 14,
// //     height: 14,
// //     marginRight: 8,
// //     borderRadius: 3,
// //   },

// //   labelText: {
// //     fontSize: 14,
// //     color: '#1f2937',
// //   },
// // });




import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView, Dimensions } from 'react-native';
import { getIncomes, getExpenses } from './db';
import { useFocusEffect } from 'expo-router';
import { PieChart } from 'react-native-chart-kit';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Modal, ScrollView } from 'react-native';

export default function Kakeibo() {
  const navigation = useNavigation();
  const [totalIncome, setTotalIncome] = useState(0);
  const [totalExpenses, setTotalExpenses] = useState(0);
  const [netSavings, setNetSavings] = useState(0);
  const [expensesByCategory, setExpensesByCategory] = useState([]);
  const [expensesByKakeibo, setExpensesByKakeibo] = useState([]);
  const [incomes, setIncomes] = useState([]);
  const [helpVisible, setHelpVisible] = useState(false);

  const fixedColors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40'];

  useFocusEffect(
    useCallback(() => {
      fetchFinancialData();
    }, [])
  );

  const fetchFinancialData = async () => {
    const income = await fetchIncomes();
    const expenses = await fetchExpenses();
    setNetSavings(income - expenses);
  };

  const fetchIncomes = () =>
    new Promise(resolve => {
      getIncomes(fetchedIncomes => {
        const sum = fetchedIncomes.reduce((acc, i) => acc + (i.amount || 0), 0);
        setIncomes(fetchedIncomes);
        setTotalIncome(sum);
        resolve(sum);
      });
    });

  const fetchExpenses = () =>
    new Promise(resolve => {
      getExpenses(fetchedExpenses => {
        const sum = fetchedExpenses.reduce((acc, e) => acc + (e.amount_spent || 0), 0);

        // Group by category
        const grouped = fetchedExpenses.reduce((acc, e) => {
          acc[e.category_id] = (acc[e.category_id] || 0) + (e.amount_spent || 0);
          return acc;
        }, {});
        setExpensesByCategory(Object.entries(grouped));

        // Group by kakeibo type
        const groupedKakeibo = fetchedExpenses.reduce((acc, e) => {
          acc[e.kakeibo_type] = (acc[e.kakeibo_type] || 0) + (e.amount_spent || 0);
          return acc;
        }, {});
        setExpensesByKakeibo(Object.entries(groupedKakeibo));

        setTotalExpenses(sum);
        resolve(sum);
      });
    });

  const renderPieChart = (dataArray) => {
    if (!dataArray || dataArray.length === 0) return null;

    const pieData = dataArray
      .filter(item => item && item[1] > 0)
      .map((item, index) => ({
        name: item[0] || 'Unknown',
        population: item[1],
        color: fixedColors[index % fixedColors.length],
        legendFontColor: '#333',
        legendFontSize: 14,
      }));

    if (!pieData.length) return null;

    return (
      <View style={styles.chartCard}>
        <PieChart
          data={pieData}
          width={Dimensions.get('window').width - 40}
          height={200}
          chartConfig={{
            backgroundColor: '#fff',
            backgroundGradientFrom: '#fff',
            backgroundGradientTo: '#fff',
            color: (opacity = 1) => `rgba(0,0,0,${opacity})`,
          }}
          accessor="population"
          backgroundColor="transparent"
          paddingLeft="-9"
          absolute
        />
        <View style={styles.labelsContainer}>
          {pieData.map((item, index) => (
            <View key={index} style={styles.labelRow}>
              <View style={[styles.labelColorBox, { backgroundColor: item.color }]} />
              <Text style={styles.labelText}>
                {item.name}: {item.population.toFixed(2)}
              </Text>
            </View>
          ))}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        ListHeaderComponent={
          <>
            <View style={styles.drawerButtonContainer}>
              <TouchableOpacity onPress={() => navigation.openDrawer()}>
                <Ionicons name="menu" size={28} color="#333" />
              </TouchableOpacity>
            </View>

            <Text style={styles.header}>Kakeibo Dashboard</Text>

            <View style={styles.card}>
              <View style={styles.cardRow}>
                <Text style={styles.cardText}>Total Income:</Text>
                <Text style={styles.cardTextRight}>₹{totalIncome.toFixed(2)}</Text>
              </View>
              <View style={styles.cardRow}>
                <Text style={styles.cardText}>Total Expenses:</Text>
                <Text style={styles.cardTextRight}>₹{totalExpenses.toFixed(2)}</Text>
              </View>
              <View style={styles.cardRow}>
                <Text style={[styles.cardText, { color: netSavings >= 0 ? 'green' : 'red' }]}>
                  Net Savings:
                </Text>
                <Text style={styles.cardTextRight}>₹{netSavings.toFixed(2)}</Text>
              </View>
              <View style={styles.cardRow}>
                <Text style={styles.cardText}>Remaining Budget:</Text>
                <Text style={styles.cardTextRight}>₹{netSavings > 0 ? netSavings.toFixed(2) : '0.00'}</Text>
              </View>
            </View>

            <View style={styles.buttonContainer}>
              <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Expense')}>
                <Text style={styles.buttonText}>Add Expense</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Income')}>
                <Text style={styles.buttonText}>Add Income</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.expensecard}>
              <Text style={styles.subHeader}>Recent Expenses</Text>
              <FlatList
                data={expensesByCategory}
                renderItem={({ item }) => (
                  <View style={styles.listItem}>
                    <Text style={styles.itemText}>{item[0]}</Text>
                    <Text style={styles.itemTextRight}>{item[1].toFixed(2)}</Text>
                  </View>
                )}
                keyExtractor={(item) => item[0]}
              />
              <Text style={styles.totalTextRight}>Total: ₹{totalExpenses.toFixed(2)}</Text>
            </View>
          </>
        }
        ListFooterComponent={
          <>
            <View style={styles.incomecard}>
              <Text style={styles.subHeader}>Recent Income</Text>
              <FlatList
                data={incomes.map(i => [i.source, i.amount])} // transform for PieChart
                renderItem={({ item }) => (
                  <View style={styles.listItem}>
                    <Text style={styles.itemText}>{item[0]}</Text>
                    <Text style={styles.itemTextRight}>{item[1].toFixed(2)}</Text>
                  </View>
                )}
                keyExtractor={(item) => item[0]}
              />
              <Text style={styles.totalTextRight}>Total: ₹{totalIncome.toFixed(2)}</Text>
            </View>

            <Text style={styles.subHeader}>Expense Breakdown</Text>
            {renderPieChart(expensesByCategory)}

            <Text style={styles.subHeader}>Income Breakdown</Text>
            {renderPieChart(incomes.map(i => [i.source, i.amount]))}

            <Text style={styles.subHeader}>Kakeibo Type Breakdown</Text>
            {renderPieChart(expensesByKakeibo)}
          </>
        }
      />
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
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F5F3F0'//'#f0f2f5', // Neutral light gray background
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
    color: '#1e1e1e',
  },
  card: {
    backgroundColor: '#ffff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
   
  },
  expensecard: {
    backgroundColor: '#fff', // Subtle coral red tint
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
 },
  incomecard: {
    backgroundColor: '#fff', // Subtle teal green tint
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
  },
  cardText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  cardTextRight: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'right',
    color: '#333',
  },
  totalTextRight: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'right',
    marginTop: 10,
    color: '#222',
  },

  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#007bff', // Modern blue
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  subHeader: {
    fontSize: 16,
    fontWeight: '700',
    marginVertical: 4,
    color: '#222',
  },
  Headerincome: {
    fontSize: 16,
    fontWeight: '700',
    marginVertical: 10,
    color: '#2c3e50',
  },
  Headerkakeibo: {
    fontSize: 16,
    fontWeight: '700',
    marginVertical: 10,
    color: '#2c3e50',
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  itemText: {
    fontSize: 16,
    color: '#444',
  },
  itemTextRight: {
    fontSize: 16,
    color: '#444',
    textAlign: 'right',
  },
  chartContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20,
    backgroundColor: 'lightgray',
    borderRadius: 12,
    padding: 16,
    elevation: 3,
  },
  chartCard: {
    backgroundColor: '#fafdffff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
  },
  labelsContainer: {
    marginTop: 10,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  labelColorBox: {
    width: 14,
    height: 14,
    marginRight: 8,
    borderRadius: 3,
  },
  labelText: {
    fontSize: 14,
    color: '#333',
  },
});

// // Add your existing styles here
// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f2f2f2' },
//   drawerButtonContainer: { margin: 10 },
//   header: { fontSize: 22, fontWeight: 'bold', marginVertical: 10, textAlign: 'center' },
//   card: { backgroundColor: '#fff', margin: 10, padding: 10, borderRadius: 8, elevation: 2 },
//   cardRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 5 },
//   cardText: { fontSize: 16 },
//   cardTextRight: { fontSize: 16, fontWeight: 'bold' },
//   buttonContainer: { flexDirection: 'row', justifyContent: 'space-around', marginVertical: 10 },
//   button: { backgroundColor: '#36A2EB', padding: 10, borderRadius: 6 },
//   buttonText: { color: '#fff', fontWeight: 'bold' },
//   expensecard: { backgroundColor: '#fff', margin: 10, padding: 10, borderRadius: 8 },
//   incomecard: { backgroundColor: '#fff', margin: 10, padding: 10, borderRadius: 8 },
//   subHeader: { fontSize: 18, fontWeight: 'bold', marginVertical: 5 },
//   listItem: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 3 },
//   itemText: { fontSize: 14 },
//   itemTextRight: { fontSize: 14, fontWeight: 'bold' },
//   totalTextRight: { textAlign: 'right', fontWeight: 'bold', marginTop: 5 },
//   chartCard: { marginVertical: 10, padding: 10, backgroundColor: '#fff', borderRadius: 8 },
//   labelsContainer: { marginTop: 10 },
//   labelRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 2 },
//   labelColorBox: { width: 16, height: 16, marginRight: 6 },
//   labelText: { fontSize: 14 },
// });
