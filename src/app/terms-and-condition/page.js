// pages/terms.js
import Head from 'next/head';

export default function TermsOfService() {
  return (
    <>
      <Head>
        <title>Terms of Service</title>
        <meta name="description" content="Review our terms and conditions for using QTSurvey services." />
      </Head>
      <main className="w-full max-w-[70rem] mx-auto px-4 pb-5 pt-30">
        <h1 className="text-4xl font-bold mb-4 ">Terms</h1>
        <p className="text-md mb-2 font-bold">June 27, 2018</p>

        <section className="mb-8">
          <h2 className="text-md font-semibold mb-2">Acknowledgment & Acceptance</h2>
          <p className="text-sm mb-2 font-bold">
            By enrolling and/or using the  QTSurvey Website (“QTSurvey.com”), you agree that you have read and understand this Agreement (“Agreement”) and that your use of  QTSurvey shall conform to its terms and conditions. If you choose not to agree with the terms and conditions set forth, it is illegal to continue to sign up and use the service.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-md font-semibold mb-2">Terms of Participation & Enrollment</h2>
          <p className="text-sm mb-2 font-bold">
            Registration is permitted to individuals 18+ years and 13+ years with parental consent. Participation is not permitted by users residing in countries listed in the  QTSurvey Terms. To close an account, the member must log in, visit the profile page, and click “Close Account.” Follow the instructions to proceed with closure of the account. To delete the account completely, please reach out to support@ QTSurvey.com.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-md font-semibold mb-2">Points</h2>
          <p className="text-sm mb-2 font-bold">
             QTSurvey reserves the right to adjust the member&rsquo;s points balance and reverse rewards in situations such as incomplete transactions, credit card fraud, rushed surveys, technological issues, duplicate or canceled transactions, and reversed transactions. Points may be spent only on rewards offered through  QTSurvey at the time of redemption.  QTSurvey is not responsible for lost or stolen rewards once issued. Rewards are subject to change at any time without notice. The number of Points required to redeem for a reward is subject to change at any time without notice.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-md font-semibold mb-2">Verification</h2>
          <p className="text-sm mb-2 font-bold">
            In order to maintain the integrity of the  QTSurvey system, members agree to provide accurate and valid information. Failure to do so may result in the suspension of the member&rsquo;s account.  QTSurvey reserves the right to terminate or disable any membership if it believes the member has violated or acted inconsistently with the rules of  QTSurvey or the intent of this Agreement. Termination of membership will result in the cancellation of all of the member&rsquo;s Points.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-md font-semibold mb-2">Modifications</h2>
          <p className="text-sm mb-2 font-bold">
             QTSurvey reserves the right to change this Agreement, and/or any part thereof, at any time. The most recent version of this Agreement will be located on the  QTSurvey Website and linked to in the footer. Member’s non-termination or continued use of  QTSurvey constitutes an affirmative acknowledgment by the member of any modification to the Member Terms of Service Agreement and consent to abide and be bound by any terms thereof.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-md font-semibold mb-2">Laws</h2>
          <p className="text-sm mb-2 font-bold">
            Any dispute or claim arising out of or in relation to this Agreement, or the interpretation, making, performance, breach, or termination thereof, shall be finally settled by binding arbitration in the jurisdiction of Reward Holdings. Judgment on the award rendered by the arbitrators may be entered in any court having jurisdiction thereof. Member and  QTSurvey agree that, any provision of applicable law notwithstanding, neither party will request, and the arbitrators shall have no authority to award, punitive or exemplary damages against the other party.
          </p>
        </section>
      </main>
    </>
  );
}
