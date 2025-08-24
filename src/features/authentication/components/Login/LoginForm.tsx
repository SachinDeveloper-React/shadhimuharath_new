import { TextInputProps, View } from 'react-native';
import React, { useState } from 'react';
import { Button, Input, Text } from '@shared/components';

type Props = TextInputProps & {
  onPress: () => void;
  disabled?: boolean;
};

const LoginForm = ({ onPress, disabled, ...props }: Props) => {
  return (
    <View style={{ paddingHorizontal: 16 }}>
      <Input
        {...props}
        placeholder="Mobile No"
        label="Mobile No"
        required
        variant="default"
        inputMode="numeric"
        keyboardType="numeric"
        maxLength={10}
        leftIcon={
          <Text color="#838383" size={14} weight="regular">
            +91
          </Text>
        }
      />
      <Button title="Login" disabled={disabled} onPress={onPress} />
    </View>
  );
};

export default LoginForm;
