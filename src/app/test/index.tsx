import { View, Text, StyleSheet } from "react-native";

export default function PageTest() {
    return (
        <View style={styles.blocks}>
            <View style={styles.block}>
                <Text>1</Text>
            </View>
            <View style={styles.block}>
                <Text>2</Text>
            </View>
            <View style={styles.block}>
                <Text>3</Text>
            </View>
            <View style={styles.block}>
                <Text>4</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    blocks: {
        flexWrap: "wrap",
        flexDirection: "row",
        justifyContent: "center",
        gap: 20,
    },
    block: {
        width: "45%",
        height: 100,
        maxWidth: 200,
        minWidth: 150,
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 2,
        borderColor: "black",
    },
});
