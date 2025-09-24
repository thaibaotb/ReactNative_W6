import * as React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, Image } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

function Screen1({ navigation }) {
  const [product, setProduct] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [selectedColor, setSelectedColor] = React.useState(null);

  React.useEffect(() => {
    fetch("https://68c9fbb4ceef5a150f667b90.mockapi.io/product")
      .then(res => res.json())
      .then(json => {
        const p = json[0]; // lấy sản phẩm đầu tiên
        setProduct(p);

        // mặc định lấy màu đầu tiên
        const firstColorName = Object.keys(p.color[0])[0];
        const firstColorUrl = p.color[0][firstColorName];
        setSelectedColor({ name: firstColorName, url: firstColorUrl });

        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="blue" />
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.center}>
        <Text>Không có dữ liệu sản phẩm</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', padding: 16 }}>
      {/* Hình sản phẩm */}
      <View style={{ alignItems: 'center' }}>
        {selectedColor ? (
          <Image
            source={{ uri: selectedColor.url }}
            style={{ width: 200, height: 300, borderRadius: 12, marginBottom: 12 }}
            resizeMode="contain"
          />
        ) : (
          <View style={{ width: 200, height: 360, backgroundColor: "#ccc" }} />
        )}
      </View>

      {/* Thông tin sản phẩm */}
      <Text style={{ fontSize: 16, fontWeight: '500', marginBottom: 4 }}>
        {product.productName}
      </Text>
      <Text style={{ fontSize: 14, color: '#555', marginBottom: 4 }}>
        {product.shopName}
      </Text>

      {/* Đánh giá (demo) */}
      <Text style={{ fontSize: 14, color: '#f1c40f', marginBottom: 4 }}>
        ★★★★★ <Text style={{ color: '#000' }}>(Xem 828 đánh giá)</Text>
      </Text>

      {/* Giá */}
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
        <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#000', marginRight: 8 }}>
          {product.price}
        </Text>
        <Text style={{ fontSize: 14, color: '#888', textDecorationLine: 'line-through' }}>
          1.990.000 đ
        </Text>
      </View>

      {/* Chính sách */}
      <Text style={{ color: 'red', marginBottom: 12 }}>Ở ĐÂU RẺ HƠN HOÀN TIỀN</Text>

      {/* Nút chọn màu */}
      <TouchableOpacity
        style={{
          borderWidth: 1,
          borderColor: '#ccc',
          borderRadius: 8,
          paddingVertical: 10,
          paddingHorizontal: 12,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 16,
        }}
        onPress={() => navigation.navigate('Screen2', {
          productName: product.productName,
          shopName: product.shopName,
          price: product.price,
          selectedColorUrl: selectedColor?.url,
          colors: product.color // Truyền danh sách màu và URL
        })}
      >
        <Text style={{ fontSize: 16 }}>4 MÀU - CHỌN MÀU</Text>
        <Text style={{ fontSize: 18 }}>›</Text>
      </TouchableOpacity>

      {/* Nút chọn mua */}
      <TouchableOpacity
        style={{
          backgroundColor: 'red',
          paddingVertical: 14,
          borderRadius: 6,
          alignItems: 'center',
        }}
        onPress={() => navigation.navigate('Screen2', {
          productName: product.productName,
          shopName: product.shopName,
          price: product.price,
          selectedColorUrl: selectedColor?.url,
          colors: product.color // Truyền danh sách màu và URL
        })}
      >
        <Text style={{ color: '#fff', fontSize: 16, fontWeight: '600' }}>CHỌN MUA</Text>
      </TouchableOpacity>
    </View>
  );
}

function Screen2({ navigation, route }) {
  const colors = ['white', 'red', 'black', 'blue']; // 4 màu: trắng, đỏ, đen, xanh
  const [selectedColor, setSelectedColor] = React.useState(null);
  const { productName, shopName, price, selectedColorUrl, colors: colorOptions } = route.params;

  // Ánh xạ màu với URL hình ảnh
  const getColorUrl = (colorName) => {
    const colorMap = {
      'white': colorOptions.find(c => Object.keys(c)[0] === 'Trang')?.Trang,
      'red': colorOptions.find(c => Object.keys(c)[0] === 'Do')?.Do,
      'black': colorOptions.find(c => Object.keys(c)[0] === 'Den')?.Den,
      'blue': colorOptions.find(c => Object.keys(c)[0] === 'Xanh')?.Xanh,
    };
    return colorMap[colorName] || selectedColorUrl;
  };

  const handleColorSelect = (color) => {
    setSelectedColor(color);
  };

  const handleDone = () => {
    const selectedColorUrl = getColorUrl(selectedColor);
    navigation.navigate('Screen3', { 
      selectedColor, 
      productName, 
      shopName, 
      price,
      selectedColorUrl
    });
  };

  return (
    <View style={styles.container}>
      <View style={{ alignItems: 'center', marginBottom: 16 }}>
        {selectedColorUrl ? (
          <Image
            source={{ uri: selectedColorUrl }}
            style={{ width: 100, height: 100, borderRadius: 12 }}
            resizeMode="contain"
          />
        ) : (
          <View style={{ width: 200, height: 300, backgroundColor: "#ccc" }} />
        )}
        <Text style={{ fontSize: 16, fontWeight: '500', marginTop: 8 }}>
          {productName || 'Điện Thoại Vsmart Joy 3'}
        </Text>
        <Text style={{ fontSize: 14, color: '#555' }}>
          {shopName || 'Hàng chính hãng'}
        </Text>
      </View>
      <Text style={{ fontSize: 16, marginBottom: 16 }}>Chọn một màu bên dưới:</Text>
      <View style={{ flexDirection: 'column', alignItems: 'center', marginBottom: 16 }}>
        {colors.map((c) => (
          <TouchableOpacity
            key={c}
            style={[styles.colorBtn, { backgroundColor: c }, selectedColor === c && styles.selectedColorBtn]}
            onPress={() => handleColorSelect(c)}
          />
        ))}
      </View>
      <TouchableOpacity
        style={styles.doneButton}
        onPress={handleDone}
        disabled={!selectedColor}
      >
        <Text style={styles.doneButtonText}>XONG</Text>
      </TouchableOpacity>
    </View>
  );
}

function Screen3({ navigation, route }) {
  const { selectedColor, productName, shopName, price, selectedColorUrl } = route.params;

  return (
    <View style={styles.container}>
      <View style={{ alignItems: 'center', marginBottom: 16 }}>
        {selectedColorUrl ? (
          <Image
            source={{ uri: selectedColorUrl }}
            style={{ width: 100, height: 100, borderRadius: 12 }}
            resizeMode="contain"
          />
        ) : selectedColor ? (
          <View
            style={{ width: 200, height: 300, backgroundColor: selectedColor, borderRadius: 12 }}
          />
        ) : (
          <View style={{ width: 200, height: 300, backgroundColor: "#ccc" }} />
        )}
        <Text style={{ fontSize: 16, fontWeight: '500', marginTop: 8 }}>{productName}</Text>
        <Text style={{ fontSize: 14, color: '#555' }}>{shopName}</Text>
        <Text style={{ fontSize: 14, color: '#555' }}>Màu: {selectedColor || 'Chưa chọn'}</Text>
        <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#000', marginTop: 4 }}>{price}</Text>
      </View>
      <Text style={{ fontSize: 16, marginBottom: 0 }}>Chọn một màu bên dưới:</Text>
      <View style={{ flexDirection: 'column', alignItems: 'center', marginBottom: 0 }}>
        {['white', 'red', 'black', 'blue'].map((c) => (
          <TouchableOpacity
            key={c}
            style={[styles.colorBtn, { backgroundColor: c }]}
            disabled
          />
        ))}
      </View>
      <TouchableOpacity
        style={styles.doneButton}
        onPress={() => navigation.navigate('Screen4', { 
          selectedColor,
          productName,
          shopName,
          price,
          selectedColorUrl
        })}
      >
        <Text style={styles.doneButtonText}>XONG</Text>
      </TouchableOpacity>
    </View>
  );
}

function Screen4({ route }) {
  const { selectedColor, productName, shopName, price, selectedColorUrl } = route.params;

  return (
    <View style={styles.container}>
      <View style={{ alignItems: 'center', marginBottom: 16 }}>
        {selectedColorUrl ? (
          <Image
            source={{ uri: selectedColorUrl }}
            style={{ width: 200, height: 300, borderRadius: 12, marginBottom: 12 }}
            resizeMode="contain"
          />
        ) : selectedColor ? (
          <View
            style={{ width: 200, height: 300, backgroundColor: selectedColor, borderRadius: 12, marginBottom: 12 }}
          />
        ) : (
          <View style={{ width: 200, height: 300, backgroundColor: "#ccc", marginBottom: 12 }} />
        )}
        <Text style={{ fontSize: 16, fontWeight: '500', marginBottom: 4 }}>
          {productName}
        </Text>
        <Text style={{ fontSize: 14, color: '#555', marginBottom: 4 }}>
          {shopName}
        </Text>
        <Text style={{ fontSize: 14, color: '#f1c40f', marginBottom: 4 }}>
          ★★★★★ <Text style={{ color: '#000' }}>(Xem 828 đánh giá)</Text>
        </Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#000', marginRight: 8 }}>
            {price}
          </Text>
          <Text style={{ fontSize: 14, color: '#888', textDecorationLine: 'line-through' }}>
            1.990.000 đ
          </Text>
        </View>
        <Text style={{ color: 'red', marginBottom: 12 }}>Ở ĐÂU RẺ HƠN HOÀN TIỀN</Text>
      </View>
      <TouchableOpacity
        style={{
          borderWidth: 1,
          borderColor: '#ccc',
          borderRadius: 8,
          paddingVertical: 10,
          paddingHorizontal: 12,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 16,
        }}
        onPress={() => navigation.navigate('Screen2', {
          productName,
          shopName,
          price,
          selectedColorUrl: selectedColorUrl,
          colors: [{Trang: 'https://res.cloudinary.com/deffewpuq/image/upload/v1758674720/vs_silver_orxxvd.png'}, {Do: 'https://res.cloudinary.com/deffewpuq/image/upload/v1758674720/vs_red_v7cesg.png'}, {Den: 'https://res.cloudinary.com/deffewpuq/image/upload/v1758674720/vs_black_mjojyv.png'}, {Xanh: 'https://res.cloudinary.com/deffewpuq/image/upload/v1758674720/vs_blue_zftwms.png'}]
        })}
      >
        <Text style={{ fontSize: 16 }}>4 MÀU - CHỌN LẠI</Text>
        <Text style={{ fontSize: 18 }}>›</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={{
          backgroundColor: 'red',
          paddingVertical: 14,
          borderRadius: 6,
          alignItems: 'center',
          width: '100%'
        }}
        onPress={() => {/* Thêm logic mua hàng ở đây */}}
      >
        <Text style={{ color: '#fff', fontSize: 16, fontWeight: '600' }}>CHỌN MUA</Text>
      </TouchableOpacity>
    </View>
  );
}

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: true }}>
        <Stack.Screen name="Screen1" component={Screen1} />
        <Stack.Screen name="Screen2" component={Screen2} />
        <Stack.Screen name="Screen3" component={Screen3} />
        <Stack.Screen name="Screen4" component={Screen4} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  container: { flex: 1, backgroundColor: '#d3d3d3', padding: 16, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 20, fontWeight: '600' },
  colorBtn: { width: 60, height: 60, borderRadius: 8, marginVertical: 8, borderWidth: 1, borderColor: '#ccc' },
  selectedColorBtn: { borderWidth: 2, borderColor: 'blue' },
  doneButton: { 
    backgroundColor: '#4169E1', 
    paddingVertical: 12, 
    paddingHorizontal: 40, 
    borderRadius: 8, 
    alignItems: 'center', 
    width: '100%' 
  },
  doneButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  phonePreview: { width: 160, height: 280, borderRadius: 12, marginVertical: 16, borderWidth: 1, borderColor: '#111' },
});