import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Alert,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';

type Screen = 'packages' | 'form' | 'payment' | 'receipt';
type PaymentMethod = 'cash' | 'gcash' | 'applepay' | null;

interface Package {
  name: string;
  price: number;
  description: string;
}

export default function App() {
  const router = useRouter();
  const [screen, setScreen] = useState<Screen>('packages');
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(null);
  const [backendMessage, setBackendMessage] = useState('');

  // Fetch backend connection test
  useEffect(() => {
    fetch('http://192.168.100.227:5000/api/message')
      .then((res) => res.json())
      .then((data) => setBackendMessage(data.message))
      .catch(() => setBackendMessage('Could not connect to backend.'));
  }, []);

  // PACKAGES
  const packages: Package[] = [
    { name: 'Lcd Replacement', price: 3000, description: 'Lcd Replacement.' },
    { name: 'Battery Replacement', price: 2500, description: 'Battery Replacement.' },
    { name: 'Canvas', price: 5, description: 'Canvas.' },
    { name: 'Checking Phone', price: 10, description: 'Checking Phone.' },
  ];

  const selectPackage = (pkg: Package) => {
    setSelectedPackage(pkg);
    setScreen('form');
  };

  const submitForm = async () => {
    if (!name || !address) {
      Alert.alert('Please fill in all fields');
      return;
    }

    const booking = {
      name,
      address,
      package: selectedPackage?.name,
      price: selectedPackage?.price,
    };

    try {
      await fetch('http://192.168.100.227:5000/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(booking),
      });

      setScreen('payment');
    } catch {
      Alert.alert('Error connecting to backend');
    }
  };

  const confirmPayment = async () => {
    if (!paymentMethod) {
      Alert.alert('Please select a payment method');
      return;
    }

    try {
      await fetch('http://192.168.100.227:5000/api/payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paymentMethod }),
      });

      // Also send done count for task tracking
      await fetch('http://192.168.100.227:5000/api/done-count', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ doneCount: 1 }),
      });

      setScreen('receipt');
    } catch {
      Alert.alert('Payment failed');
    }
  };

  const goToDetails = () => router.push('/pages/details');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Text style={styles.header}>TechiFY Booking App</Text>

        {screen === 'packages' && (
          <>
            <Text style={styles.subtitle}>Select a Cleaning Package</Text>
            {packages.map((pkg) => (
              <TouchableOpacity
                key={pkg.name}
                style={styles.card}
                onPress={() => selectPackage(pkg)}
              >
                <Text style={styles.pkgName}>{pkg.name}</Text>
                <Text>{pkg.description}</Text>
                <Text style={styles.price}>₱{pkg.price}</Text>
              </TouchableOpacity>
            ))}
            <View style={styles.backendBox}>
              <Text style={styles.backendLabel}>Backend Message:</Text>
              <Text>{backendMessage}</Text>
            </View>
          </>
        )}

        {screen === 'form' && (
          <>
            <Text style={styles.subtitle}>Enter Your Details</Text>
            <TextInput
              style={styles.input}
              placeholder="Full Name"
              value={name}
              onChangeText={setName}
            />
            <TextInput
              style={styles.input}
              placeholder="Address"
              value={address}
              onChangeText={setAddress}
            />
            <TouchableOpacity style={styles.nextButton} onPress={submitForm}>
              <Text style={styles.nextText}>Proceed to Payment</Text>
            </TouchableOpacity>
          </>
        )}

        {screen === 'payment' && (
          <>
            <Text style={styles.subtitle}>Select Payment Method</Text>
            {['cash', 'gcash', 'applepay'].map((method) => (
              <TouchableOpacity
                key={method}
                style={[
                  styles.card,
                  paymentMethod === method && { borderColor: '#10B981' },
                ]}
                onPress={() => setPaymentMethod(method as PaymentMethod)}
              >
                <Text style={styles.pkgName}>{method.toUpperCase()}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={styles.nextButton} onPress={confirmPayment}>
              <Text style={styles.nextText}>Confirm Payment</Text>
            </TouchableOpacity>
          </>
        )}

        {screen === 'receipt' && (
          <>
            <Text style={styles.subtitle}>Payment Successful 🎉</Text>
            <View style={styles.card}>
              <Text style={styles.pkgName}>Thank you, {name}!</Text>
              <Text>Package: {selectedPackage?.name}</Text>
              <Text>Total Paid: ₱{selectedPackage?.price}</Text>
              <Text>Payment Method: {paymentMethod}</Text>
            </View>
            <TouchableOpacity style={styles.nextButton} onPress={goToDetails}>
              <Text style={styles.nextText}>Go to Details</Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA', padding: 24 },
  header: { fontSize: 26, fontWeight: 'bold', marginBottom: 10, color: '#2563EB' },
  subtitle: { fontSize: 18, marginBottom: 12, color: '#374151', fontWeight: '600' },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  pkgName: { fontSize: 18, fontWeight: 'bold', color: '#111827' },
  price: { color: '#10B981', fontWeight: 'bold', marginTop: 6 },
  input: {
    backgroundColor: '#fff',
    borderRadius: 8,
    borderColor: '#D1D5DB',
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
  },
  nextButton: {
    backgroundColor: '#10B981',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  nextText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  backendBox: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
    marginTop: 16,
  },
  backendLabel: { fontWeight: 'bold', color: '#111' },
});
