import * as React from 'react';
import { View, Text, FlatList, TextInput, StyleSheet, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons'; // Sử dụng Ionicons từ react-native-vector-icons

const Tab = createBottomTabNavigator();

// Màn hình Home: Danh sách đơn giản với FlatList
function HomeScreen() {
  const data = [
    { id: '1', title: 'Item 1' },
    { id: '2', title: 'Item 2' },
    { id: '3', title: 'Item 3' },
    { id: '4', title: 'Item 4' },
    { id: '5', title: 'Item 5' },
  ];

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text>{item.title}</Text>
    </View>
  );

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Home - Danh sách</Text>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
}

// Màn hình Search: TextInput để nhập từ khóa
function SearchScreen() {
  const [keyword, setKeyword] = React.useState('');

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Search</Text>
      <TextInput
        style={styles.textInput}
        placeholder="Nhập từ khóa tìm kiếm..."
        value={keyword}
        onChangeText={setKeyword}
        autoCapitalize="none"
      />
      <Text>Kết quả tìm kiếm cho: {keyword || 'Chưa nhập'}</Text>
    </View>
  );
}

// Màn hình Profile: Avatar + Name từ API
function ProfileScreen() {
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
      <Text style={styles.title}>Profile</Text>
      <Image
        source={{ uri: defaultColorUrl }} // Hiển thị hình điện thoại từ API
        style={styles.avatar}
        onError={(e) => console.log('Lỗi tải ảnh:', e.nativeEvent.error)}
      />
      <Text style={styles.name}>{product.productName}</Text>
      <TouchableOpacity style={styles.button}>
        <Text>Chỉnh sửa profile</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            if (route.name === 'Home') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Search') {
              iconName = focused ? 'search' : 'search-outline';
            } else if (route.name === 'Profile') {
              iconName = focused ? 'person' : 'person-outline';
            }

            return <Icon name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: 'tomato',
          tabBarInactiveTintColor: 'gray',
          headerShown: false, // Ẩn header để gọn gàng hơn
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Search" component={SearchScreen} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  listContainer: {
    paddingBottom: 20,
  },
  item: {
    backgroundColor: '#f0f0f0',
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    width: '100%',
    borderRadius: 5,
  },
  textInput: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    width: '100%',
    paddingHorizontal: 10,
    marginBottom: 20,
    borderRadius: 5,
  },
  avatar: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
  },
  name: {
    fontSize: 20,
    marginBottom: 20,
    textAlign: 'center',
  },
  button: {
    backgroundColor: 'tomato',
    padding: 10,
    borderRadius: 5,
    width: '100%',
    alignItems: 'center',
  },
});