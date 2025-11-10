    import React from "react";
    import { Tabs } from "expo-router"; // <-- SỬ DỤNG Tabs từ expo-router
    import { Ionicons } from "@expo/vector-icons";

    // Không cần import các component màn hình nữa, Expo Router sẽ tự tìm

    export default function TabLayout() {
      // Đây mới là nơi bạn định nghĩa menu tab
      return (
        <Tabs
          screenOptions={({ route }) => ({
            tabBarIcon: ({ color, size }) => {
              let iconName: keyof typeof Ionicons.glyphMap = "home";

              if (route.name === "business-card") { // <-- DÙNG TÊN TỆP
                iconName = "person-circle-outline";
              } else if (route.name === "average-score") {
                iconName = "calculator-outline";
              } else if (route.name === "change-color") {
                iconName = "color-palette-outline";
              } else if (route.name === "todo-list") {
                iconName = "list-outline";
              }

              return <Ionicons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: "#007AFF",
            tabBarInactiveTintColor: "gray",
            headerShown: false,
          })}
        >
          {/* Expo Router sẽ tự động tạo các màn hình dựa trên tên tệp */}
          <Tabs.Screen
            name="business-card" // Tên tệp business-card.tsx
            options={{ title: "Danh thiếp" }} // Đây là tên hiển thị trên tab
          />
          <Tabs.Screen
            name="average-score"
            options={{ title: "Tính điểm" }}
          />
          <Tabs.Screen
            name="change-color"
            options={{ title: "Đổi màu" }}
          />
          <Tabs.Screen
            name="todo-list"
            options={{ title: "Công việc" }}
          />
        </Tabs>
      );
    }