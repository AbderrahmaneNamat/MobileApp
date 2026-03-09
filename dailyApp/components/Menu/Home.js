import React, { useState } from 'react'
import { Pressable, Text, View } from 'react-native'

const Home = ({}) => {
    const [selected, setSelected] = useState("Today");
  return (
    <View>
        
        <View style={{ marginTop: 20 }}>
          <Text style={{ fontSize: 16, color: "#555" }}>
            Welcome to the Home Screen!
          </Text>

          <Text style={{ fontSize: 16, color: "#555", marginTop: 10 }}>
            Activities
          </Text>

          {/* FILTER BUTTONS */}
          <View style={{ flexDirection: "row", marginTop: 20 }}>
            <Pressable
              onPress={() => setSelected("Today")}
              style={{
                borderWidth: 1,
                borderColor: "#ccc",
                borderRadius: 5,
                paddingHorizontal: 10,
                paddingVertical: 5,
                marginRight: 20,
                backgroundColor:
                  selected === "Today" ? "#007bff" : "transparent"
              }}
            >
              <Text style={{ color: selected === "Today" ? "white" : "#555" }}>
                Today
              </Text>
            </Pressable>

            <Pressable
              onPress={() => setSelected("Tomorrow")}
              style={{
                borderWidth: 1,
                borderColor: "#ccc",
                borderRadius: 5,
                paddingHorizontal: 10,
                paddingVertical: 5,
                backgroundColor:
                  selected === "Tomorrow" ? "#007bff" : "transparent"
              }}
            >
              <Text style={{ color: selected === "Tomorrow" ? "white" : "#555" }}>
                Tomorrow
              </Text>
            </Pressable>
          </View>

          {/* CONTENT CARD */}
          <View
            style={{
              borderRadius: 5,
              padding: 20,
              marginTop: 20,
              backgroundColor: "white",
              width: 500,
              alignItems: "center"
            }}
          >
            <Text style={{ fontSize: 16, color: "#555" }}>
              No activities for {selected}.
            </Text>
          </View>
        </View>
    </View>
  )
}

export default Home