import { createThemedStyles } from '@app/providers';
import { RightIcon } from '@assets/icons';
import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  LayoutAnimation,
  Platform,
  UIManager,
  ScrollView,
  SafeAreaView,
  Text,
} from 'react-native';
import { Theme } from 'types';

type FAQItem = {
  question: string;
  answer: string;
};

const FAQ_DATA: FAQItem[] = [
  {
    question: 'How to upgrade to premium account?',
    answer:
      'To create an account, download the app, click on "Sign Up," and enter your details such as name, email, phone number, and password. You can also sign up using Google, LinkedIn, or other available options.',
  },
  {
    question: 'What are the benefits of Premium Plan?',
    answer:
      'Once you have created an account and completed your profile, browse job listings, select a job that interests you, and click the "Apply" button. Some employers may require you to upload a resume or answer screening questions.',
  },
  {
    question: 'Can I cancel my premium membership?',
    answer:
      'Go to the "Profile" section in the app and tap on "Edit." You can update your personal details, work experience, skills, and education. To upload a new resume, go to the "Resume" section and select "Upload New."',
  },
  {
    question: 'How can I contact customer support?',
    answer:
      'You can track your job applications in the "My Applications" or "Job History" section of the app. Here, you will see the status of each application, such as "Applied," "Under',
  },
  {
    question: 'How does the matchmaker algorithm work?',
    answer:
      'Enable notifications in the app settings to receive alerts about new job postings that match your profile. You can also set up job preferences to get personalized recommendations.',
  },
];

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const FaqScreen = () => {
  const styles = useThemeStyles();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleExpand = (index: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedIndex(prevIndex => (prevIndex === index ? null : index));
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {FAQ_DATA.map((item, index) => {
          const isExpanded = expandedIndex === index;
          return (
            <View key={index} style={styles.item}>
              <TouchableOpacity
                onPress={() => toggleExpand(index)}
                activeOpacity={0.7}
              >
                <View style={styles.questionContainer}>
                  <Text style={styles.question}>{item.question}</Text>
                  <View
                    style={{
                      transform: [
                        {
                          rotate: isExpanded ? '90deg' : '270deg',
                        },
                      ],
                    }}
                  >
                    <RightIcon />
                  </View>
                </View>
              </TouchableOpacity>
              {isExpanded && (
                <View style={styles.answerContainer}>
                  <Text style={styles.answer}>{item.answer}</Text>
                </View>
              )}
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
};

export default FaqScreen;

const useThemeStyles = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    scrollContainer: {
      padding: theme.spacing.md, // 16
    },
    header: {
      fontSize: theme.typography.fontSize.xxl, // 24
      fontWeight: theme.typography.fontWeight.bold,
      fontFamily: theme.typography.fontFamilyBold,
      marginBottom: theme.spacing.md, // 16
      color: theme.colors.text,
    },
    item: {
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.divider,
      paddingVertical: theme.spacing.md, // 16
    },
    questionContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    question: {
      flex: 1,
    },
    icon: {
      fontSize: theme.typography.fontSize.lg, // 16
      fontWeight: theme.typography.fontWeight.bold,
      fontFamily: theme.typography.fontFamilyBold,
      marginLeft: theme.spacing.sm, // 8
      color: theme.colors.text,
    },
    answerContainer: {
      marginTop: theme.spacing.xs, // 8
    },
    answer: {
      fontSize: theme.typography.fontSize.md, // 14
      color: theme.colors.textAccordion,
      fontFamily: theme.typography.fontFamily,
      fontWeight: theme.typography.fontWeight.regular,
    },
  }),
);
