import * as React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Dữ liệu sản phẩm giả lập
const products = [
  { id: '1', name: 'Điện Thoại Vsmart Joy 3', price: '1.790.000 đ', image: 'https://res.cloudinary.com/deffewpuq/image/upload/v1758674720/vs_red_v7cesg.png' },
  { id: '2', name: 'Laptop Dell Inspiron', price: '15.990.000 đ', image: 'https://via.placeholder.com/150' },
  { id: '3', name: 'Tai Nghe AirPods', price: '3.490.000 đ', image: 'https://via.placeholder.com/150' },
];

// Màn hình Products (Tab1)
function ProductsScreen({ navigation }) {
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.productItem}
      onPress={() => navigation.navigate('ProductDetails', { id: item.id })}
    >
      <Image source={{ uri: item.image }} style={styles.productImage} />
      <View>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.productPrice}>{item.price}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Products</Text>
      <FlatList
        data={products}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
}

// Màn hình Favorites (Tab2)
function FavoritesScreen() {
  const [favorites, setFavorites] = React.useState([]);

  const addFavorite = (product) => {
    if (!favorites.find(fav => fav.id === product.id)) {
      setFavorites([...favorites, product]);
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.productItem}>
      <Image source={{ uri: item.image }} style={styles.productImage} />
      <View>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.productPrice}>{item.price}</Text>
      </View>
      <TouchableOpacity
        style={styles.removeButton}
        onPress={() => setFavorites(favorites.filter(fav => fav.id !== item.id))}
      >
        <Text style={styles.removeText}>Xóa</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Favorites</Text>
      {favorites.length === 0 ? (
        <Text>Chưa có sản phẩm yêu thích</Text>
      ) : (
        <FlatList
          data={favorites}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
        />
      )}
    </View>
  );
}

// Màn hình Product Details
function ProductDetailsScreen({ route, navigation }) {
  const { id } = route.params;
  const product = products.find(p => p.id === id);

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Product Details</Text>
      {product ? (
        <>
          <Image source={{ uri: product.image }} style={styles.detailImage} />
          <Text style={styles.detailName}>{product.name}</Text>
          <Text style={styles.detailPrice}>{product.price}</Text>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => navigation.navigate('Home', { screen: 'Favorites', params: { product } })}
          >
            <Text style={styles.addText}>Thêm vào Yêu thích</Text>
          </TouchableOpacity>
        </>
      ) : (
        <Text>Sản phẩm không tồn tại</Text>
      )}
    </View>
  );
}

// Tab Navigator
function HomeTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Products') {
            iconName = focused ? 'list' : 'list-outline';
          } else if (route.name === 'Favorites') {
            iconName = focused ? 'heart' : 'heart-outline';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: 'tomato',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="Products" component={ProductsScreen} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
    </Tab.Navigator>
  );
}

// Stack Navigator
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeTabs} />
        <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  listContainer: {
    paddingBottom: 20,
  },
  productItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 10,
    marginVertical: 8,
    borderRadius: 5,
    elevation: 2,
  },
  productImage: {
    width: 50,
    height: 50,
    marginRight: 10,
    borderRadius: 5,
  },
  productName: {
    fontSize: 16,
    fontWeight: '500',
  },
  productPrice: {
    fontSize: 14,
    color: '#555',
  },
  removeButton: {
    backgroundColor: '#ff4444',
    padding: 5,
    borderRadius: 5,
    marginLeft: 10,
  },
  removeText: {
    color: '#fff',
    fontSize: 12,
  },
  detailImage: {
    width: 200,
    height: 200,
    alignSelf: 'center',
    marginBottom: 20,
    borderRadius: 10,
  },
  detailName: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  detailPrice: {
    fontSize: 18,
    color: '#555',
    textAlign: 'center',
    marginBottom: 20,
  },
  addButton: {
    backgroundColor: 'green',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  addText: {
    color: '#fff',
    fontSize: 16,
  },
});