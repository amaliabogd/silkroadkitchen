import { Tabs } from 'expo-router';
import { SymbolView } from 'expo-symbols';

const tabIcons = {
  index: { ios: 'house.fill', android: 'home', web: 'home' },
  menu: { ios: 'fork.knife', android: 'restaurant_menu', web: 'restaurant_menu' },
  contacts: { ios: 'person.crop.circle', android: 'contact_page', web: 'contact_page' },
} as const;

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#7A342B',
        tabBarInactiveTintColor: '#665A51',
        tabBarLabelStyle: {
          fontSize: 15,
          fontWeight: '600',
        },
        tabBarStyle: {
          backgroundColor: '#FFFDF9',
          height: 64,
          paddingTop: 8,
        },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({ color }) => <SymbolView name={tabIcons.index} tintColor={color} size={22} /> }} />
      <Tabs.Screen name="menu" options={{ title: 'Menu', tabBarIcon: ({ color }) => <SymbolView name={tabIcons.menu} tintColor={color} size={22} /> }} />
      <Tabs.Screen name="contacts" options={{ title: 'Contacts', tabBarIcon: ({ color }) => <SymbolView name={tabIcons.contacts} tintColor={color} size={22} /> }} />
      <Tabs.Screen name="tables" options={{ href: null, headerShown: true, title: 'Book a table' }} />
      <Tabs.Screen name="areas" options={{ href: null, headerShown: true, title: 'Choose an area' }} />
      <Tabs.Screen name="preorder" options={{ href: null, headerShown: true, title: 'Pre-order' }} />
      <Tabs.Screen name="confirm" options={{ href: null, headerShown: true, title: 'Confirm booking' }} />
      <Tabs.Screen name="dish/[id]" options={{ href: null, headerShown: true, title: 'Dish details' }} />
    </Tabs>
  );
}
