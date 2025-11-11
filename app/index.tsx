import { Text, View } from "react-native";

export default function Index() {
  return (
    <View className="bg-light-background dark:bg-dark-background flex-1 justify-center items-center">
      <Text className="text-5xl text-light-text dark:text-dark-text">
        Olá, mundo!
      </Text>
    </View>
  );
}
