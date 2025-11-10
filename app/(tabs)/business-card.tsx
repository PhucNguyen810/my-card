import React from "react";
import { StyleSheet, Text, View, Image, TouchableOpacity, Linking, Alert, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";

// Hàm xử lý hành động khi nhấn vào thông tin liên hệ
const handlePress = (type: 'email' | 'tel', value: string) => {
  const url = `${type}:${value}`;
  Linking.canOpenURL(url)
    .then(supported => {
      if (supported) {
        return Linking.openURL(url);
      } else {
        Alert.alert("Lỗi", `Không thể thực hiện hành động này.`);
      }
    })
    .catch(err => console.error("An error occurred", err));
};

export default function BusinessCard() {
  const email = "phucnguyen.maxi@gmail.com";
  const phone = "0342480222";

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image
          source={require("../../../assets/images/phuc.png")}
          style={styles.avatar}
        />
        <Text style={styles.name}>Nguyễn Thị Hồng Phúc</Text>
        <Text style={styles.job}>Business Analyst</Text>

        {/* Contact Info Section */}
        <View style={styles.contactContainer}>
          <TouchableOpacity style={styles.contactRow} onPress={() => handlePress('email', email)}>
            <Ionicons name="mail-outline" size={20} color="#007AFF" />
            <Text style={styles.contactText}>{email}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.contactRow} onPress={() => handlePress('tel', phone)}>
            <Ionicons name="call-outline" size={20} color="#34C759" />
            <Text style={styles.contactText}>{phone}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#E9F0F8", // Màu nền nhẹ nhàng hơn
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 20, // Tăng bo góc
    padding: 24,
    alignItems: "center",
    width: '90%', // Rộng hơn
    maxWidth: 350,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1, // Giảm độ đậm của bóng
    shadowRadius: 20,
    elevation: 15,
  },
  avatar: {
    width: 120, // To hơn
    height: 120, // To hơn
    borderRadius: 60,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: '#007AFF' // Thêm viền cho avatar
  },
  name: {
    fontSize: 24, // To hơn
    fontWeight: "600", // Dùng 600 cho cảm giác hiện đại
    marginBottom: 8,
    color: '#1c1c1e',
  },
  job: {
    fontSize: 18, // To hơn
    color: "#8e8e93",
    marginBottom: 24,
    fontStyle: 'italic',
  },
  contactContainer: {
    width: '100%',
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f2f2f7',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 10,
  },
  contactText: {
    fontSize: 16,
    color: "#333",
    marginLeft: 12, // Khoảng cách giữa icon và text
  },
});
