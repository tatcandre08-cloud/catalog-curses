import { Image, StyleSheet, Text, TextInput, View } from "react-native";
type Cardprops = {
    image: any;
    title: string;
    description: string;
    category: string;
    authorname: string;
    price: number;
    oldprice: any;
    isnew: boolean;
    autrAvatar: any;
    reviewsCount: number;
    level: string;
};
export default function CourseCard({
    image,
    title,
    description,
    category,
    authorname,
    price,
    oldprice,
    isnew,
    autrAvatar,
    reviewsCount,
    level,
}: Cardprops) {
    const discount = ((oldprice - price) / oldprice) * 100;

    const autorNameLine = authorname.split(" ");
    const nameAuthorInisial = `${autorNameLine[0][0]} ${autorNameLine[1][0]}`;

    return (
        <View style={styles.card}>
            {level == "beginner" && (
                <View style={styles.card__beginner}>
                    <Text style={styles.card__beginnerText}>Новичок</Text>
                </View>
            )}
            {level == "advanced" && (
                <View style={styles.card__advanced}>
                    <Text style={styles.card__advancedText}>Средний</Text>
                </View>
            )}
            {level == "intermediate" && (
                <View style={styles.card__intermediate}>
                    <Text style={styles.card__intermediateText}>
                        Продвинутый
                    </Text>
                </View>
            )}
            <Text style={styles.card__title}>{title}</Text>
            <Text numberOfLines={2}>{description}</Text>
            <View style={styles.card__category}>{category}</View>
            {image == null ? (
                <View style={styles.card__placeholder}>
                    <TextInput placeholder={title[0]}></TextInput>
                </View>
            ) : (
                <View>
                    <Image source={image} style={styles.card__image} />
                    <View style={styles.card__discountBadge}>
                        {oldprice && <Text>- {Math.round(discount)} %</Text>}
                    </View>
                    {isnew === true && (
                        <View style={styles.card__newBadge}>
                            {
                                <Text style={styles.card__newBadge__text}>
                                    NEW
                                </Text>
                            }
                        </View>
                    )}
                </View>
            )}
            <View style={styles.container__authorInfos}>
                {autrAvatar == null ? (
                    <View style={styles.card__initials}>
                        <Text style={styles.card__autrInitials}>
                            {nameAuthorInisial}
                        </Text>
                    </View>
                ) : (
                    <View>
                        <Image
                            source={autrAvatar}
                            style={styles.card__autrAvatar}
                        ></Image>
                    </View>
                )}
                <Text>{authorname}</Text>
                {reviewsCount === 0 ? (
                    <Text>нет отзывов</Text>
                ) : (
                    <>
                        <Text>4.8</Text>
                        <Image
                            source={{
                                uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlDqC0nSHGELRU7AlwNG4SvQWHiHEDskQRdZErHIA1wA&s=10",
                            }}
                            style={styles.card__stare}
                        ></Image>
                    </>
                )}
                <View style={styles.container__prices}>
                    {oldprice ? (
                        <>
                            <Text style={styles.card__oldPrice}>
                                {oldprice}
                            </Text>
                            <Text style={styles.card__price2}>{price}</Text>
                        </>
                    ) : price === 0 ? (
                        <Text style={styles.card__textVisePrice}>
                            Бесплатно
                        </Text>
                    ) : (
                        <Text style={styles.card__price}>{price}</Text>
                    )}
                </View>
            </View>
            {}
        </View>
    );
}
const styles = StyleSheet.create({
    card__image: {
        width: 100,
        height: 100,
    },

    card__oldPrice: {
        textDecorationLine: "line-through",
    },
    card__textVisePrice: {
        color: "green",
    },
    card: {
        maxWidth: "56%",
        minWidth: "47%",
        height: "27%",

        borderRadius: 12,

        shadowOffset: { width: 5, height: 5 },
        shadowColor: "black",
        shadowRadius: 0.1,
        borderColor: "white",
        backgroundColor: "white",
    },

    container__authorInfos: {
        flexDirection: "row",
        gap: 10,
        alignItems: "flex-end",
        position: "absolute",
        bottom: 3,
        left: 0,
    },
    card__price: {
        fontSize: 15,
        fontWeight: "600",
    },
    card__title: {
        fontSize: 20,
        fontWeight: "800",
    },
    card__discountBadge: {
        width: 20,
        height: 7,
        position: "absolute",
        backgroundColor: "red",
        justifyContent: "flex-end",
        alignItems: "flex-start",
    },
    card__newBadge: {
        width: 17,
        height: 9,
        position: "absolute",
        justifyContent: "flex-start",
        alignItems: "flex-start",
        borderRadius: 5,
        borderColor: "#7FFF00",
        backgroundColor: "#7FFF00",
        paddingLeft: 3,
    },
    card__newBadge__text: {
        fontSize: 5,
        color: "white",
    },
    card__initials: {
        width: 30,
        height: 30,
        borderRadius: 15,
        borderColor: "blue",
        borderWidth: 5,
        paddingBottom: 5,
        backgroundColor: "blue",
    },
    card__autrInitials: {
        flexDirection: "row",
        fontSize: 10,
        color: "white",
        marginTop: 4,
    },
    card__autrAvatar: {
        width: 30,
        height: 30,
        borderRadius: 15,
    },
    card__beginner: {
        width: 77,
        height: 20,
        borderRadius: 7,
        backgroundColor: "#00FA9A",
        borderColor: "#00FA9A",
    },
    card__beginnerText: {
        marginLeft: 7,
        marginBottom: 3,
    },
    card__advanced: {
        width: 77,
        height: 20,
        borderRadius: 7,
        backgroundColor: "orange",
        borderColor: "orange",
    },
    card__advancedText: {
        marginLeft: 8,
        marginBottom: 5,
    },
    card__intermediate: {
        width: 110,
        height: 20,
        borderRadius: 7,
        backgroundColor: "red",
        borderColor: "red",
    },
    card__intermediateText: {
        color: "white",
        marginLeft: 9,
        marginBottom: 7,
    },
    card__placeholder: {
        width: 50,
        height: 50,
        backgroundColor: "gray",
        borderColor: "gray",
        textAlign: "center",
    },
    container__prices: {
        justifyContent: "flex-end",
        alignItems: "flex-end",
        paddingRight: 50,
        paddingLeft: 20,
        paddingTop: 3,
    },
    card__price2: {
        color: "red",
    },
    container__text__image: {
        gap: 5,
        flexDirection: "row",
    },
    card__stare: {
        width: 10,
        height: 10,
        marginBottom: 3,
        gap: 10,
    },

    card__category: {
        height: 20,
        width: 57,
        borderRadius: 10,
        backgroundColor: "#CECBE2",
    },
});
