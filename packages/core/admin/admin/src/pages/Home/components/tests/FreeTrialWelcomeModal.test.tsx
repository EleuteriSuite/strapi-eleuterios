import { render, screen, waitFor } from '@tests/utils';

import { FreeTrialWelcomeModal } from '../FreeTrialWelcomeModal';

jest.mock('../../../../services/admin', () => ({
  useInitQuery: jest.fn(() => ({
    data: {
      uuid: 'test-uuid',
    },
  })),
}));

describe('FreeTrialWelcomeModal', () => {
  it('should render when license is trial', async () => {
    render(<FreeTrialWelcomeModal />);

    await waitFor(() => {
      expect(screen.getByText("We're glad to have you on board")).toBeInTheDocument();
    });
  });
});
