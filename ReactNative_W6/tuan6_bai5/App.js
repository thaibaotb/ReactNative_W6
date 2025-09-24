import * as React from 'react';
import { View, Text, Switch, StyleSheet, Image, Dimensions, Button, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';

const Drawer = createDrawerNavigator();
const { width } = Dimensions.get('window');

// Màn hình Home
function HomeScreen({ navigation }) {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Home Screen</Text>
      <Text>Chào mừng bạn đến với ứng dụng!</Text>
      <Button title="Open Drawer" onPress={() => navigation.openDrawer()} />
    </View>
  );
}

// Màn hình Profile
function ProfileScreen({ navigation }) {
  const [product, setProduct] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    fetch("https://68c9fbb4ceef5a150f667b90.mockapi.io/product")
      .then(res => res.json())
      .then(json => {
        const p = json[0]; // Lấy sản phẩm đầu tiên
        setProduct(p);
        setLoading(false);
      })
      .catch(err => {
        console.error('Lỗi fetch API:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={styles.screen}>
        <ActivityIndicator size="large" color="blue" />
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.screen}>
        <Text>Không có dữ liệu sản phẩm</Text>
      </View>
    );
  }

  // Lấy URL hình ảnh mặc định (màu đầu tiên)
  const defaultColorUrl = product.color[0][Object.keys(product.color[0])[0]];

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Profile Screen</Text>
      <Image
        source={{ uri: defaultColorUrl }} // Hình từ API
        style={styles.avatar}
        onError={(e) => console.log('Lỗi tải ảnh:', e.nativeEvent.error)}
      />
      <Text style={styles.userInfo}>Tên: Nguyễn Văn A</Text>
      <Text style={styles.userInfo}>Email: nguyen.van.a@example.com</Text>
      <Button title="Open Drawer" onPress={() => navigation.openDrawer()} />
    </View>
  );
}

// Màn hình Settings
function SettingsScreen({ navigation }) {
  const [isDarkMode, setIsDarkMode] = React.useState(false);

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Settings Screen</Text>
      <View style={styles.settingItem}>
        <Text>Chế độ tối</Text>
        <Switch onValueChange={setIsDarkMode} value={isDarkMode} />
      </View>
      <View style={styles.settingItem}>
        <Text>Thông báo</Text>
        <Switch onValueChange={() => {}} value={true} />
      </View>
      <Button title="Open Drawer" onPress={() => navigation.openDrawer()} />
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        screenOptions={{
          drawerStyle: {
            width: width * 0.65, // Thu nhỏ Drawer
          },
          drawerActiveTintColor: '#ff6347', // Màu tomato
          drawerInactiveTintColor: '#808080', // Màu gray
          headerShown: true, // Hiển thị header để dễ nhận biết chuyển đổi
          headerTitleAlign: 'center',
        }}
        initialRouteName="Home"
      >
        <Drawer.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Home' }}
        />
        <Drawer.Screen
          name="Profile"
          component={ProfileScreen}
          options={{ title: 'Profile' }}
        />
        <Drawer.Screen
          name="Settings"
          component={SettingsScreen}
          options={{ title: 'Settings' }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10,
  },
  userInfo: {
    fontSize: 14,
    marginBottom: 8,
    textAlign: 'center',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '85%',
    padding: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: '#ddd',
  },
});