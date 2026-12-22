import CourseCard from "@/components/CourseCard";
import { StyleSheet, View, ScrollView } from "react-native";
import { courses } from "../data/courses";

export default function HomeScreen() {
    return (
        <ScrollView contentContainerStyle={styles.block__cards}>
            {courses.map((curse) => (
                <CourseCard
                    key={curse.id}
                    image={curse.image}
                    title={curse.title}
                    description={curse.description}
                    category={curse.category}
                    authorname={curse.author.name}
                    price={curse.price}
                    oldprice={curse.oldPrice}
                    isnew={curse.isNew}
                    autrAvatar={curse.author.avatar}
                    reviewsCount={curse.reviewsCount}
                    level={curse.level}
                />
            ))}
        </ScrollView>
    );
}
const styles = StyleSheet.create({
    block__cards: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: 10,
    },
});
//     return (
//         <ScrollView>
//             {courses.map((cours, index) => (
//                 <View key={index}>
//                     <Text>{[cours.author.avatar, cours.author.name]}</Text>
//                     <Text>{cours.category}</Text>
//                     <Text>{cours.currency}</Text>
//                     <Text>{cours.description}</Text>
//                     <Text>{cours.durationHours}</Text>
//                     <Text>{cours.id}</Text>
//                     <Text>{cours.image}</Text>
//                     <Text>{cours.isFavorite}</Text>
//                     <Text>{cours.isNew}</Text>
//                     <Text>{cours.lessonsCount}</Text>
//                     <Text>{cours.level}</Text>
//                     <Text>{cours.oldPrice}</Text>
//                     <Text>{cours.price}</Text>
//                     <Text>{cours.rating}</Text>
//                     <Text>{cours.reviewsCount}</Text>
//                     <Text>{cours.tags}</Text>
//                     <Text>{cours.title}</Text>
//                 </View>
//             ))}
//         </ScrollView>
//     );
// }
// const styles = StyleSheet.create({
//     container: {},
// });
