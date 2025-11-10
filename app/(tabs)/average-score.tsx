import React, { useState } from "react";
import { View, TextInput, Text, Button, StyleSheet, Alert } from "react-native";

export default function AverageScore() {
  const [math, setMath] = useState("");
  const [physics, setPhysics] = useState("");
  const [chem, setChem] = useState("");
  const [average, setAverage] = useState<string | null>(null); // Lưu kết quả dưới dạng string

  const calcAverage = () => {
    // Chuyển đổi input thành số, nếu không hợp lệ thì mặc định là 0
    const m = parseFloat(math);
    const p = parseFloat(physics);
    const c = parseFloat(chem);

    // Kiểm tra xem các giá trị nhập vào có phải là số hợp lệ không
    if (isNaN(m) || isNaN(p) || isNaN(c)) {
      Alert.alert("Lỗi", "Vui lòng nhập điểm hợp lệ cho tất cả các môn học.");
      return;
    }

    // Tính điểm trung bình và làm tròn đến 2 chữ số thập phân
    const avg = ((m + p + c) / 3).toFixed(2);
    setAverage(avg);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tính điểm trung bình</Text>
      <TextInput
        style={styles.input}
        placeholder="Nhập điểm Toán"
        keyboardType="numeric"
        value={math}
        onChangeText={setMath}
      />
      <TextInput
        style={styles.input}
        placeholder="Nhập điểm Lý"
        keyboardType="numeric"
        value={physics}
        onChangeText={setPhysics}
      />
      <TextInput
        style={styles.input}
        placeholder="Nhập điểm Hóa"
        keyboardType="numeric"
        value={chem}
        onChangeText={setChem}
      />
      <Button title="Tính điểm trung bình" onPress={calcAverage} />

      {/* Chỉ hiển thị kết quả khi `average` không phải là null */}
      {average !== null && (
        <Text style={styles.result}>Điểm trung bình của bạn là: {average}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: '#fff', // Thêm màu nền cho dễ nhìn
  },
  title: {
    fontSize: 22, // Tăng kích thước chữ
    marginBottom: 20, // Tăng khoảng cách
    fontWeight: "bold",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    width: "90%", // Tăng chiều rộng
    padding: 12, // Tăng padding
    borderRadius: 8,
    marginBottom: 15, // Tăng khoảng cách
    fontSize: 16, // Tăng kích thước chữ
  },
  result: {
    marginTop: 25, // Tăng khoảng cách
    fontSize: 20, // Tăng kích thước chữ
    fontWeight: "bold",
    color: '#007AFF', // Thêm màu cho kết quả
  },
});
