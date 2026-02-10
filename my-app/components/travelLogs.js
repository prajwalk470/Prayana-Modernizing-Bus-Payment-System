import { View, Text } from "react-native";
import React, { useEffect, useState } from "react";
import Icon from "react-native-vector-icons/FontAwesome6";

const TravelLogs = (props) => {
  const [color,changeColor] = useState("")
  useEffect(()=>{
    if(props.source == "recharge")
        changeColor("green")
    else changeColor("#FF0000")
  })
  return (
    <View>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <View className="flex-row items-center ">
          {props.source && (
            <Text style={{ fontSize: 16, color: "#555", marginRight: 20 }}>
              {props.source == "recharge" ? "recharge" : props.source}
            </Text>
          )}
          {props.source !== "recharge" && (
            <Icon name="arrow-right" size={15} color="black" />
          )}
          {props.destination && (
            <Text style={{ fontSize: 16, color: "#555", marginLeft: 20 }}>
              {props.destination}
            </Text>
          )}
        </View>
        <Text
          style={{
            fontSize: 18,
            fontWeight: "bold",
            color: color,
          }}
        >
          {props.source=='recharge'?'+':'-'}₹{props.amount}
        </Text>
      </View>
      {props.timestamp && (
        <View className="flex-row justify-between">
          <Text style={{ fontSize: 14, color: "#888", textAlign: "right" }}>
            {new Date(props.timestamp).toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
              hour12: true,
            })}
          </Text>
          <Text style={{ fontSize: 14, color: "#888", textAlign: "right" }}>
            {new Date(props.timestamp).toLocaleDateString("en-us", {
              month: "long",
              day: "numeric",
            })}
            th
          </Text>
        </View>
      )}
      <View
        style={{
          borderBottomColor: "#e5e7eb",
          borderBottomWidth: 1,
          marginVertical:15
        }}
      />
    </View>
  );
};

export default TravelLogs;

// {props.timestamp && (
//   <Text style={{ fontSize: 14, color: "#888", textAlign: "right" }}>
//     Date: {new Date(props.timestamp).toLocaleTimeString('en-US', {
// hour: '2-digit',
// minute: '2-digit',
// hour12: true
// })}
