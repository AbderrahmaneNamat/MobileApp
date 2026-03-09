import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import Home from "./Menu/Home";
import Weekly from "./Menu/Weekly";
import App from "../App";
import Monthly from "./Menu/Monthly";

const Main = () => {
  const [active, setActive] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState("monthly");

  return (
    <View style={{ flex: 1 }}>

      {/* HEADER */}
      <View style={{ backgroundColor: "#2f3132", padding: 10 }}>
        <Text
          style={{ fontSize: 20, fontWeight: "bold", color: "white" }}
          onPress={() => setActive((prev) => !prev)}
        >
          ☰
        </Text>
      </View>

      {/* SIDEBAR MENU */}
      {active && (
        <View
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: 0,
            width: 180,
            backgroundColor: "#808080",
            zIndex: 9999,
            paddingTop: 40
          }}
        >
          <Text
            style={{ color: "white", padding: 10, textAlign: "right", cursor: "pointer" }}
            onPress={() => setActive(false)}
          >
            ✕
          </Text>

          {["home", "weekly", "monthly", "profile", "settings"].map((item) => (
            <Pressable
              key={item}
              onPress={() => {
                setSelectedMenu(item);
                setActive(false);
                console.log(item);
              }}
            >
              <Text style={{ color: "white", padding: 10 }}>
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </Text>
            </Pressable>
          ))}
        </View>
      )}

      {/* MAIN CONTENT */}
      <View style={{ padding: 20 }}>
        <Text style={{ fontSize: 20, fontWeight: "bold", textAlign: "center" }}>
          {selectedMenu.charAt(0).toUpperCase() + selectedMenu.slice(1)}
        </Text>

      </View>

      {/* PAGE CONTENT */}
      {selectedMenu === "home" && <Home />}
      {selectedMenu === "weekly" && <App />}
      {selectedMenu === "monthly" && <Monthly />}
      {selectedMenu === "profile" && <Text>Profile Page</Text>}
      {selectedMenu === "settings" && <Text>Settings Page</Text>}
    </View>
  );
};

export default Main;
