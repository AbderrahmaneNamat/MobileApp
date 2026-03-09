import React from "react";
import { Text, View } from "react-native";

const Monthly = () => {
  const now = new Date();
  const months = [];

  // 3 months before and 3 months after current month
  for (let i = -3; i <= 3; i++) {
    months.push(new Date(now.getFullYear(), now.getMonth() + i, 1));
  }

  // Helper to get all days in a month
  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const numDays = new Date(year, month + 1, 0).getDate();
    const days = [];
    for (let i = 1; i <= numDays; i++) {
      days.push(i);
    }
    return days;
  };

  const today = now.getDate();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 10 }}>
        Monthly Calendar
      </Text>

      <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
        {months.map((monthDate, index) => {
          {console.log("date", monthDate)}
          const days = getDaysInMonth(monthDate);
          const isCurrentMonth =
            monthDate.getMonth() === currentMonth &&
            monthDate.getFullYear() === currentYear;

          return (
            <View
              key={index}
              style={{
                borderWidth: 1,
                borderColor: "black",
                borderRadius: 8,
                padding: 10,
                margin: 5,
                width: 150,
                backgroundColor: isCurrentMonth ? "#cce5ff" : "white",
              }}
            >
              {/* Month Header */}
              <Text style={{ fontWeight: "bold", textAlign: "center", marginBottom: 5 }}>
                {monthDate.toLocaleString("en-US", { month: "long" })} {monthDate.getFullYear()}
              </Text>

              {/* Days Grid */}
              <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
                {days.map((day) => {
                  const isToday = isCurrentMonth && day === today;

                  return (
                    <View
                      key={day}
                      style={{
                        width: 20,
                        height: 20,
                        margin: 2,
                        justifyContent: "center",
                        alignItems: "center",
                        backgroundColor: isToday ? "#007bff" : "transparent",
                        borderRadius: 4,
                      }}
                    >
                      <Text style={{ fontSize: 12, color: isToday ? "white" : "black" }}>
                        {day}
                      </Text>
                    </View>
                  );
                })}
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
};

export default Monthly;
