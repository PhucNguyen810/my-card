import React, { useState } from "react";
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, Alert, Modal, KeyboardAvoidingView, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";

// 1. Cập nhật kiểu dữ liệu cho công việc với các trường mới
interface Task {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
}

export default function TodoList() {
  // State cho danh sách công việc
  const [tasks, setTasks] = useState<Task[]>([]);

  // State để điều khiển việc hiển thị Modal
  const [modalVisible, setModalVisible] = useState(false);

  // State cho các trường nhập liệu trong Modal
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  // Hàm thêm công việc mới
  const addTask = () => {
    if (title.trim() === "") {
      Alert.alert("Lỗi", "Vui lòng nhập tiêu đề công việc.");
      return;
    }

    const newTask: Task = {
      id: Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      date: date.trim(),
      time: time.trim(),
    };

    setTasks([newTask, ...tasks]); // Thêm công việc mới vào đầu danh sách
    clearForm(); // Xóa các trường trong form
    setModalVisible(false); // Ẩn Modal sau khi thêm
  };

  // Hàm xóa công việc
  const removeTask = (id: string) => {
    Alert.alert(
      "Xác nhận xóa",
      "Bạn có chắc chắn muốn xóa công việc này không?",
      [
        { text: "Hủy", style: "cancel" },
        {
          text: "Xóa",
          style: "destructive",
          onPress: () => {
            setTasks(currentTasks => currentTasks.filter(task => task.id !== id));
          },
        },
      ]
    );
  };

  // Hàm xóa dữ liệu trong form thêm mới
  const clearForm = () => {
    setTitle("");
    setDescription("");
    setDate("");
    setTime("");
  };

  // Component hiển thị khi danh sách rỗng
  const renderEmptyComponent = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="checkmark-done-circle-outline" size={60} color="#ccc" />
      <Text style={styles.emptyText}>Tuyệt vời! Không có công việc nào.</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Modal để thêm công việc mới */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.modalContainer}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Thêm công việc mới</Text>
            <TextInput style={styles.input} placeholder="Tiêu đề công việc (*)" value={title} onChangeText={setTitle} />
            <TextInput style={styles.input} placeholder="Mô tả" value={description} onChangeText={setDescription} />
            <TextInput style={styles.input} placeholder="Ngày (DD/MM/YYYY)" value={date} onChangeText={setDate} />
            <TextInput style={styles.input} placeholder="Giờ (HH:mm)" value={time} onChangeText={setTime} />

            <View style={styles.modalButtonContainer}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => {
                  setModalVisible(false);
                  clearForm();
                }}
              >
                <Text style={styles.modalButtonText}>Hủy</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.addButtonModal]}
                onPress={addTask}
              >
                <Text style={styles.modalButtonText}>Thêm</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      {/* Tiêu đề chính và nút mở Modal */}
      <View style={styles.header}>
        <Text style={styles.title}>Danh sách công việc</Text>
        <TouchableOpacity style={styles.openModalButton} onPress={() => setModalVisible(true)}>
          <Ionicons name="add" size={32} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Danh sách công việc */}
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onLongPress={() => removeTask(item.id)} style={styles.taskItem}>
            <View style={styles.taskContent}>
              <Text style={styles.taskTitle}>{item.title}</Text>
              {item.description ? <Text style={styles.taskDescription}>{item.description}</Text> : null}
              {(item.date || item.time) ? (
                <View style={styles.deadlineContainer}>
                  <Ionicons name="time-outline" size={16} color="#888" />
                  <Text style={styles.taskDeadline}>{`${item.date} ${item.time}`.trim()}</Text>
                </View>
              ) : null}
            </View>
            <TouchableOpacity onPress={() => removeTask(item.id)}>
              <Ionicons name="trash-outline" size={24} color="#ff3b30" />
            </TouchableOpacity>
          </TouchableOpacity>
        )}
        ListEmptyComponent={renderEmptyComponent}
        contentContainerStyle={{ flexGrow: 1 }}
      />
    </View>
  );
}

// --- StyleSheet ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: '#343a40',
  },
  openModalButton: {
    backgroundColor: '#007AFF',
    padding: 8,
    borderRadius: 50,
    elevation: 5,
  },
  // --- Modal Styles ---
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    width: '90%',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    elevation: 10,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: "#dee2e6",
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  modalButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 10,
  },
  modalButton: {
    flex: 1,
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#6c757d',
    marginRight: 10,
  },
  addButtonModal: {
    backgroundColor: '#007AFF',
    marginLeft: 10,
  },
  modalButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  // --- Task Item Styles ---
  taskItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginHorizontal: 20,
    marginBottom: 10,
    elevation: 2,
  },
  taskContent: {
    flex: 1,
    marginRight: 10,
  },
  taskTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#495057',
  },
  taskDescription: {
    fontSize: 14,
    color: '#6c757d',
    marginTop: 4,
  },
  deadlineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  taskDeadline: {
    fontSize: 14,
    color: '#dc3545',
    marginLeft: 5,
    fontWeight: '500',
  },
  // --- Empty List Styles ---
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    marginTop: 10,
    fontSize: 16,
    color: '#adb5bd',
  },
});
