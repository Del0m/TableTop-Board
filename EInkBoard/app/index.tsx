
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid' // a plugin!

import React from "react";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        borderColor: "blue",
        borderWidth: 12
      }}
    >
      <Text>Edit app/index.tsx to edit this screen.</Text>
      <FullCalendar
        plugins={[ dayGridPlugin ]}
        initialView="dayGridDay"
        
      />
    </View>
  );
}
