import React, { useState } from "react";
import { View, StyleSheet, TouchableOpacity, Text } from "react-native";

export default function ChangeColor() {
  // 1. Dùng state để lưu màu nền hiện tại.
  const [backgroundColor, setBackgroundColor] = useState("#87CEEB");

  // Hàm tạo ra một màu ngẫu nhiên
  const changeColor = () => {
    const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    setBackgroundColor(randomColor.toUpperCase());
  };

  return (
    // 2. Hiển thị khối màu bằng cách gán màu nền cho View chính.
    <View style={[styles.container, { backgroundColor: backgroundColor }]}>
      {/* 3. Nút "Đổi màu" để gọi hàm thay đổi màu ngẫu nhiên. */}
      <TouchableOpacity style={styles.button} onPress={changeColor}>
        <Text style={styles.buttonText}>Đổi màu</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center", // Căn giữa nút bấm
    alignItems: "center",
  },
  button: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30, // Bo tròn các góc
    // Thêm hiệu ứng đổ bóng cho đẹp hơn
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 8,
  },
  buttonText: {
    fontSize: 18,
    color: '#333',
    fontWeight: 'bold',
  }
});
