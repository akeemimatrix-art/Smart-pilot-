import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';

const Dashboard = () => {
  const [stats, setStats] = useState({
      totalOrders: 1250,
          aiHandled: "85%",
              moneySaved: "UGX 450,000"
                });
                
                  return (
                      <View style={styles.container}>
                            <Text style={styles.header}>SmartFlow Enterprise</Text>
                                  
                                        {/* Stats Cards */}
                                              <View style={styles.card}>
                                                      <Text style={styles.label}>AI Autopilot Efficiency</Text>
                                                              <Text style={styles.value}>{stats.aiHandled}</Text>
                                                                    </View>
                                                                    
                                                                          <View style={[styles.card, { backgroundColor: '#2ecc71' }]}>
                                                                                  <Text style={styles.label}>Estimated Cost Savings</Text>
                                                                                          <Text style={styles.value}>{stats.moneySaved}</Text>
                                                                                                </View>
                                                                                                
                                                                                                      <TouchableOpacity style={styles.button}>
                                                                                                              <Text style={styles.buttonText}>View Live Jumia Orders</Text>
                                                                                                                    </TouchableOpacity>
                                                                                                                        </View>
                                                                                                                          );
                                                                                                                          };
                                                                                                                          
                                                                                                                          const styles = StyleSheet.create({
                                                                                                                            container: { flex: 1, padding: 20, backgroundColor: '#f4f7f6' },
                                                                                                                              header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#2c3e50' },
                                                                                                                                card: { padding: 20, borderRadius: 15, backgroundColor: '#3498db', marginBottom: 15 },
                                                                                                                                  label: { color: '#fff', fontSize: 16 },
                                                                                                                                    value: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
                                                                                                                                      button: { padding: 15, backgroundColor: '#2c3e50', borderRadius: 10, alignItems: 'center' },
                                                                                                                                        buttonText: { color: '#fff', fontWeight: 'bold' }
                                                                                                                                        });
                                                                                                                                        
                                                                                                                                        export default Dashboard;
                                                                                                                                        import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';

const SubscriptionScreen = ({ businessData }) => {
  const [daysLeft, setDaysLeft] = useState(3);
  const [isSubscribed, setIsSubscribed] = useState(false);

  useEffect(() => {
    // Logic: Calculate days since 'createdAt'
    const joinDate = new Date(businessData.createdAt);
    const today = new Date();
    const diff = Math.floor((today - joinDate) / (1000 * 60 * 60 * 24));
    setDaysLeft(3 - diff);
  }, []);

  const handlePayment = () => {
    // This opens the Flutterwave/MasterCard payment link
    const paymentUrl = `https://checkout.flutterwave.com/v3/hosted/pay/${businessData.paymentLink}`;
    // Use Linking.openURL(paymentUrl) here
    Alert.alert("Redirecting to MasterCard Payment...");
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>SmartFlow Billing</Text>
      
      {daysLeft > 0 && !isSubscribed ? (
        <View style={{ backgroundColor: '#fff9c4', padding: 15, borderRadius: 10 }}>
          <Text>Trial Active: {daysLeft} Days Remaining</Text>
        </View>
      ) : null}

      {!isSubscribed && daysLeft <= 0 && (
        <Text style={{ color: 'red' }}>Trial Expired. Please pay to reactivate your AI.</Text>
      )}

      <TouchableOpacity onPress={handlePayment} style={{ backgroundColor: '#2c3e50', padding: 15, marginTop: 20 }}>
        <Text style={{ color: 'white', textAlign: 'center' }}>Pay with MasterCard / MoMo</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SubscriptionScreen;