import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Button
} from 'react-native';
import SwitchWeeks from './components/SwitchWeeks';

export default function App() {
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [inputValue, setInputValue] = useState('');
  const [events, setEvents] = useState({});
  const [weekStartDate, setWeekStartDate] = useState(new Date());
  console.log('Events state:', events);

  const getWeekDays = (startDate) => {
    const start = startDate.getDate() - startDate.getDay();
    const week = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(startDate.getFullYear(), startDate.getMonth(), start + i);
      const dateStr =
        d.getFullYear() + '-' +
        String(d.getMonth() + 1).padStart(2, '0') + '-' +
        String(d.getDate()).padStart(2, '0');

      week.push({
        date: dateStr,
        day: d.getDate(),
        weekday: d.toLocaleDateString('en-US', { weekday: 'short' })
      });
    }
    return week;
  };

  const weekDays = getWeekDays(weekStartDate);

  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 1; hour <= 23; hour++) {
      for (let min = 0; min < 60; min += 30) {
        const h = String(hour).padStart(2, '0');
        const m = String(min).padStart(2, '0');
        slots.push(`${h}:${m}`);
      }
    }
    return slots;
  };

  const timeSlots = generateTimeSlots();

  const addEventToSlot = () => {
    if (!selectedSlot || !inputValue) return;

    setEvents(prev => {
      const dayEvents = prev[selectedSlot.date] || {};
      const existingEvent = dayEvents[selectedSlot.time] || [];

      return {
        ...prev,
        [selectedSlot.date]: {
          ...dayEvents,
          [selectedSlot.time]: [...existingEvent, inputValue]
        }
      };
    });

    setInputValue('');
    setSelectedSlot(null);
  };

  return (
  <View>

      <SwitchWeeks weekDays={weekDays} weeksStartDay={weekStartDate} setWeeksStartDay={setWeekStartDate} />
    <View style={{ flex: 1, padding: 10 ,position:'relative'}}>

      {/* Horizontal Scroll for entire grid */}
      <ScrollView horizontal>
        <View>

          {/* Time header row */}
          <View style={{ flexDirection: 'row' }}>
            <View style={{ width: 80 }} />
            {timeSlots.map((time, index) => (
              <View
              key={index}
              style={{
                width: 80,
                borderWidth: 0.5,
                borderColor: '#dddddd',
                padding: 5
              }}
              >
                <Text style={{ fontSize: 10, textAlign: 'center' }}>
                  {time}
                </Text>
              </View>
            ))}
          </View>

          {/* Days rows */}
          {weekDays.map((day, dayIndex) => (
            <View key={dayIndex} style={{ flexDirection: 'row' }}>
              
              {/* Day label */}
              <View
                style={{
                  width: 80,
                  borderWidth: 0.5,
                  borderColor: '#ccc',
                  justifyContent: 'center',
                  alignItems: 'center'
                }}
                >
                <Text style={{ fontWeight: 'bold', fontSize: 12 }}>
                  {day.weekday}
                </Text>
                <Text style={{ fontSize: 12 }}>{day.day}</Text>
              </View>

              {/* Time slots */}
              {timeSlots.map((time, timeIndex) => (
                <TouchableOpacity
                key={timeIndex}
                style={{
                  width: 80,
                  height: 60,
                  borderWidth: 0.5,
                  borderColor: '#ccc',
                  justifyContent: 'center',
                  alignItems: 'center',
                  backgroundColor:
                  events[day.date]?.[time]
                  ? '#4caf50'
                  : '#fff'
                }}
                onPress={() =>
                  setSelectedSlot({ date: day.date, time })
                }
                >
                  <ScrollView
                    style={{
                      padding: 2,
                      width: '100%',
                      height: '100%',
                      flexDirection: 'column',
                    }}
                    >
                    {events[day.date]?.[time]?.map((event, idx) => (
                      <View
                      key={idx}
                      style={{
                        width: '100%',   // take full row
                        marginVertical: 1,
                        backgroundColor: '#4c9daf',
                        borderRadius: 5,
                        alignItems: 'center'
                      }}
                      >
                        <Text
                          style={{
                            fontSize: 10,
                            color: '#fff',
                            paddingHorizontal: 2
                          }}
                          
                          >
                          {event}
                        </Text>
                      </View>
                    ))}
                  </ScrollView>
                </TouchableOpacity>
              ))}
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Input */}
      {selectedSlot && (
        <View style={{ position: 'absolute', top:0,backgroundColor:'black', width:'100%', height:'100vh',opacity:0.2,zIndex:2,blur:0.2 }} />
      )}
      {selectedSlot && (
        <View style={{display:'flex',justifyContent:'center',alignItems:'center',position:'absolute',top:0,width:'100vw',height:'100vh',zIndex:3}}>
          <View style={{ marginTop: 20 ,width:500 ,position:'absolute',bottom:200,left:10,zIndex:3,backgroundColor:'white',padding:10,borderRadius:5,margin:'auto' }} >
            <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 10,textAlign:'right',cursor:'pointer' }} onPress={() => setSelectedSlot(null)}>
              X
            </Text>
            <Text>
              Add event for {selectedSlot.date} at {selectedSlot.time}
            </Text>

            <TextInput
              value={inputValue}
              onChangeText={setInputValue}
              placeholder="Event title"
              style={{
                borderWidth: 1,
                padding: 10,
                marginVertical: 5
              }}
              />

            <Button title="Add Event" onPress={addEventToSlot} />
          </View>
        </View>
      )}
    </View>
  </View>
  );
}
