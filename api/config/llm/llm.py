from dotenv import load_dotenv
from langchain.chat_models import init_chat_model

load_dotenv()


def get_llm():
    llm = init_chat_model(
        model="gpt-4o-mini",
        model_provider="openai",
    )
    return llm


# You can export a configured instance directly
llm = get_llm()

if __name__ == "__main__":
    # Test execution
    print(llm.invoke("Hello").content)
