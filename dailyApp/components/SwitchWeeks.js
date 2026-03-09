import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

const SwitchWeeks = ({ weekDays, weeksStartDay, setWeeksStartDay }) => {

  const handlePreviousWeek = () => {
    const prev = new Date(weeksStartDay);
    prev.setDate(prev.getDate() - 7);
    setWeeksStartDay(prev);
  };

  const handleNextWeek = () => {
    const next = new Date(weeksStartDay);
    next.setDate(next.getDate() + 7);
    setWeeksStartDay(next);
  };

  return (
    <View
      style={{
        marginBottom: 10,
        flexDirection: 'row',
        width: 900,
        backgroundColor: '#007bff',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 10
      }}
    >
      <Text style={{ color: '#fff', fontWeight: 'bold' }}>Week</Text>

      <Text style={{ color: '#fff', fontWeight: 'bold' }}>
        {weekDays[0]?.date} - {weekDays[6]?.date}
      </Text>

      <View style={{ flexDirection: 'row', gap: 10 }}>
        <TouchableOpacity
          onPress={handlePreviousWeek}
          style={{
            backgroundColor: '#c3cfdc',
            borderRadius: 15, // half of width/height
            width: 30,
            height: 30,
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          <Text>{"<"}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleNextWeek}
          style={{
            backgroundColor: '#c3cfdc',
            borderRadius: 15,
            width: 30,
            height: 30,
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          <Text>{">"}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SwitchWeeks;